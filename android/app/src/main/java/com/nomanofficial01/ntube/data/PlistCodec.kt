package com.nomanofficial01.ntube.data

import android.content.Context
import org.xmlpull.v1.XmlPullParser
import org.xmlpull.v1.XmlPullParserFactory
import java.io.StringReader

/**
 * Serializes and parses Apple XML Property List (.plist) files matching YouMod's
 * NSUserDefaults export format so configurations move seamlessly between iOS,
 * Web Studio, and NTUBE Android.
 */
object PlistCodec {

    fun encode(state: NtubePrefsState): String {
        val sb = StringBuilder()
        sb.appendLine("""<?xml version="1.0" encoding="UTF-8"?>""")
        sb.appendLine("""<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">""")
        sb.appendLine("""<plist version="1.0">""")
        sb.appendLine("<dict>")

        val allKeys = sortedSetOf<String>()
        allKeys.addAll(state.boolPrefs.keys)
        allKeys.addAll(state.intPrefs.keys)
        allKeys.addAll(state.floatPrefs.keys)
        allKeys.addAll(state.stringPrefs.keys)
        if (state.tabOrder.isNotEmpty()) allKeys.add("YouModTabOrder")
        if (state.overlayButtonOrder.isNotEmpty()) allKeys.add("YouModOverlayButtonOrder")

        for (key in allKeys) {
            if (!key.startsWith("YouMod")) continue
            sb.appendLine("\t<key>${escapeXml(key)}</key>")
            when {
                key == "YouModTabOrder" -> {
                    sb.appendLine("\t<array>")
                    state.tabOrder.forEach { tab ->
                        sb.appendLine("\t\t<dict>")
                        sb.appendLine("\t\t\t<key>id</key>")
                        sb.appendLine("\t\t\t<string>${escapeXml(tab.id)}</string>")
                        sb.appendLine("\t\t\t<key>enabled</key>")
                        sb.appendLine("\t\t\t${if (tab.enabled) "<true/>" else "<false/>"}")
                        sb.appendLine("\t\t</dict>")
                    }
                    sb.appendLine("\t</array>")
                }
                key == "YouModOverlayButtonOrder" -> {
                    sb.appendLine("\t<array>")
                    state.overlayButtonOrder.forEach { btn ->
                        sb.appendLine("\t\t<dict>")
                        sb.appendLine("\t\t\t<key>id</key>")
                        sb.appendLine("\t\t\t<string>${escapeXml(btn.id)}</string>")
                        sb.appendLine("\t\t\t<key>enabled</key>")
                        sb.appendLine("\t\t\t${if (btn.enabled) "<true/>" else "<false/>"}")
                        sb.appendLine("\t\t</dict>")
                    }
                    sb.appendLine("\t</array>")
                }
                state.boolPrefs.containsKey(key) -> {
                    sb.appendLine(if (state.boolPrefs[key] == true) "\t<true/>" else "\t<false/>")
                }
                state.intPrefs.containsKey(key) -> {
                    sb.appendLine("\t<integer>${state.intPrefs[key]}</integer>")
                }
                state.floatPrefs.containsKey(key) -> {
                    sb.appendLine("\t<real>${state.floatPrefs[key]}</real>")
                }
                state.stringPrefs.containsKey(key) -> {
                    sb.appendLine("\t<string>${escapeXml(state.stringPrefs[key].orEmpty())}</string>")
                }
            }
        }

        sb.appendLine("</dict>")
        sb.append("</plist>")
        return sb.toString()
    }

    fun decodeMerge(xmlText: String, base: NtubePrefsState): Pair<NtubePrefsState, Int> {
        val factory = XmlPullParserFactory.newInstance()
        factory.isNamespaceAware = false
        val parser = factory.newPullParser()
        parser.setInput(StringReader(xmlText))

        var event = parser.eventType
        while (event != XmlPullParser.END_DOCUMENT && !(event == XmlPullParser.START_TAG && parser.name == "dict")) {
            event = parser.next()
        }
        if (event != XmlPullParser.START_TAG) {
            throw IllegalArgumentException("Missing top-level <dict> in plist file")
        }

        val bools = base.boolPrefs.toMutableMap()
        val ints = base.intPrefs.toMutableMap()
        val floats = base.floatPrefs.toMutableMap()
        val strings = base.stringPrefs.toMutableMap()
        var tabs = base.tabOrder
        var buttons = base.overlayButtonOrder
        var importedCount = 0

        val map = parseDict(parser)
        for ((key, value) in map) {
            if (!key.startsWith("YouMod")) continue
            when (value) {
                is Boolean -> {
                    bools[key] = value
                    importedCount++
                }
                is Int -> {
                    ints[key] = value
                    importedCount++
                }
                is Float -> {
                    floats[key] = value
                    importedCount++
                }
                is String -> {
                    strings[key] = value
                    importedCount++
                }
                is List<*> -> {
                    if (key == "YouModTabOrder") {
                        val validIds = SettingsSchema.ALL_TABS.map { it.id }.toSet()
                        val parsedTabs = value.mapNotNull { entry ->
                            val d = entry as? Map<*, *> ?: return@mapNotNull null
                            val id = d["id"] as? String ?: return@mapNotNull null
                            if (!validIds.contains(id)) return@mapNotNull null
                            TabEntry(id, (d["enabled"] as? Boolean) ?: false)
                        }
                        if (parsedTabs.isNotEmpty()) {
                            val merged = parsedTabs.toMutableList()
                            SettingsSchema.ALL_TABS.forEach { meta ->
                                if (merged.none { it.id == meta.id }) merged.add(TabEntry(meta.id, false))
                            }
                            tabs = merged
                            importedCount++
                        }
                    } else if (key == "YouModOverlayButtonOrder") {
                        val validIds = SettingsSchema.ALL_OVERLAY_BUTTONS.map { it.id }.toSet()
                        val parsedBtns = value.mapNotNull { entry ->
                            val d = entry as? Map<*, *> ?: return@mapNotNull null
                            val id = d["id"] as? String ?: return@mapNotNull null
                            if (!validIds.contains(id)) return@mapNotNull null
                            OverlayButtonEntry(id, (d["enabled"] as? Boolean) ?: true)
                        }
                        if (parsedBtns.isNotEmpty()) {
                            val merged = parsedBtns.toMutableList()
                            SettingsSchema.ALL_OVERLAY_BUTTONS.forEach { meta ->
                                if (merged.none { it.id == meta.id }) merged.add(OverlayButtonEntry(meta.id, true))
                            }
                            buttons = merged
                            importedCount++
                        }
                    }
                }
            }
        }

        return base.copy(
            boolPrefs = bools,
            intPrefs = ints,
            floatPrefs = floats,
            stringPrefs = strings,
            tabOrder = tabs,
            overlayButtonOrder = buttons
        ) to importedCount
    }

    private fun parseDict(parser: XmlPullParser): Map<String, Any?> {
        val result = mutableMapOf<String, Any?>()
        var currentKey: String? = null
        var event = parser.next()
        while (event != XmlPullParser.END_DOCUMENT) {
            when (event) {
                XmlPullParser.START_TAG -> {
                    when (parser.name) {
                        "key" -> currentKey = parser.nextText().trim()
                        else -> {
                            val v = parseValue(parser)
                            if (currentKey != null) {
                                result[currentKey] = v
                                currentKey = null
                            }
                        }
                    }
                }
                XmlPullParser.END_TAG -> {
                    if (parser.name == "dict") return result
                }
            }
            event = parser.next()
        }
        return result
    }

    private fun parseArray(parser: XmlPullParser): List<Any?> {
        val list = mutableListOf<Any?>()
        var event = parser.next()
        while (event != XmlPullParser.END_DOCUMENT) {
            when (event) {
                XmlPullParser.START_TAG -> list.add(parseValue(parser))
                XmlPullParser.END_TAG -> if (parser.name == "array") return list
            }
            event = parser.next()
        }
        return list
    }

    private fun parseValue(parser: XmlPullParser): Any? = when (parser.name) {
        "true" -> {
            parser.next()
            true
        }
        "false" -> {
            parser.next()
            false
        }
        "integer" -> parser.nextText().trim().toIntOrNull() ?: 0
        "real" -> parser.nextText().trim().toFloatOrNull() ?: 0f
        "string", "date", "data" -> parser.nextText()
        "array" -> parseArray(parser)
        "dict" -> parseDict(parser)
        else -> {
            parser.nextText()
            null
        }
    }

    private fun escapeXml(input: String): String =
        input
            .replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
            .replace("\"", "&quot;")
            .replace("'", "&apos;")
}

/**
 * Helper to resolve migrated YouMod string resources by original localization key.
 */
fun Context.ymString(key: String, fallback: String = key): String {
    val normalized = "ym_" + key.lowercase().replace(Regex("[^a-z0-9_]"), "_")
    val id = resources.getIdentifier(normalized, "string", packageName)
    return if (id != 0) getString(id) else fallback
}
