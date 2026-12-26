package com.nomanofficial01.ntube.data

import androidx.annotation.DrawableRes
import kotlinx.serialization.Serializable

@Serializable
data class TabEntry(
    val id: String,
    val enabled: Boolean
)

@Serializable
data class OverlayButtonEntry(
    val id: String,
    val enabled: Boolean
)

@Serializable
data class SbSegment(
    val UUID: String,
    val category: String,
    val segment: List<Float>,
    val actionType: String = "skip",
    val videoDuration: Float = 0f
) {
    val startTime: Float get() = segment.getOrElse(0) { 0f }
    val endTime: Float get() = segment.getOrElse(1) { 0f }
    val durationSec: Float get() = (endTime - startTime).coerceAtLeast(0f)
}

@Serializable
data class NtubePrefsState(
    val boolPrefs: Map<String, Boolean> = emptyMap(),
    val intPrefs: Map<String, Int> = emptyMap(),
    val floatPrefs: Map<String, Float> = emptyMap(),
    val stringPrefs: Map<String, String> = emptyMap(),
    val tabOrder: List<TabEntry> = emptyList(),
    val overlayButtonOrder: List<OverlayButtonEntry> = emptyList(),
    val recentVideoIds: List<String> = listOf("dQw4w9WgXcQ", "kJQP7kiw5Fk", "9bZkp7q19f0", "L_LUpnjgPso")
) {
    fun getBool(key: String, default: Boolean = false): Boolean = boolPrefs[key] ?: default
    fun getInt(key: String, default: Int = 0): Int = intPrefs[key] ?: default
    fun getFloat(key: String, default: Float = 0f): Float = floatPrefs[key] ?: default
    fun getString(key: String, default: String = ""): String = stringPrefs[key] ?: default

    fun getSbAction(category: String): Int = getInt("YouModSBAction_$category", 0)
    fun getSbColor(category: String, fallback: String): String {
        val raw = getString("YouModSBColor_$category", fallback)
        return if (Regex("^#[0-9A-Fa-f]{6}$").matches(raw)) raw else fallback
    }

    fun isOledEnabled(): Boolean = getBool("YouModEnablesOLEDTheme", true)
}

enum class SettingRowType {
    TOGGLE,
    PICKER,
    TEXT_SEGMENT,
    SLIDER,
    HEADER
}

enum class VisibilityOp {
    BOOL_EQUALS,
    INT_EQUALS,
    INT_GREATER_THAN,
    ANY_BOOL_TRUE
}

data class VisibilityCondition(
    val op: VisibilityOp,
    val key: String? = null,
    val keys: List<String> = emptyList(),
    val boolValue: Boolean = false,
    val intValue: Int = 0
)

data class SettingOption(
    val labelKey: String? = null,
    val rawLabel: String? = null
)

data class SettingItemDef(
    val id: String,
    val type: SettingRowType,
    val titleKey: String,
    val subtitleKey: String? = null,
    val prefKey: String? = null,
    val options: List<SettingOption> = emptyList(),
    val defaultInt: Int = 0,
    val defaultFloat: Float = 0f,
    val defaultBool: Boolean = false,
    val min: Float = 0f,
    val max: Float = 60f,
    val step: Float = 1f,
    val unitSuffix: String = "s",
    val conditions: List<VisibilityCondition> = emptyList()
)

data class SettingSectionDef(
    val id: String,
    val titleKey: String,
    val items: List<SettingItemDef>
)

data class TabMeta(
    val id: String,
    val labelKey: String,
    @DrawableRes val iconRes: Int? = null,
    @DrawableRes val selectedIconRes: Int? = null
)

data class OverlayButtonMeta(
    val id: String,
    val labelKey: String
)

data class SbCategoryMeta(
    val id: String,
    val defaultAction: Int,
    val defaultColor: String,
    val isHighlight: Boolean = false
)

data class LocaleOption(
    val tag: String,
    val displayName: String
)
