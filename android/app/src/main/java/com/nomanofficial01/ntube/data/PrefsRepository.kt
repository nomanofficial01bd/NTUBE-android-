package com.nomanofficial01.ntube.data

import android.content.Context
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

private val Context.ntubeDataStore by preferencesDataStore(name = "ntube_preferences")

class PrefsRepository(private val context: Context) {

    private val json = Json {
        ignoreUnknownKeys = true
        encodeDefaults = true
    }

    private val stateKey = stringPreferencesKey("ntube_prefs_json_v2")

    val prefsFlow: Flow<NtubePrefsState> = context.ntubeDataStore.data.map { prefs ->
        val raw = prefs[stateKey]
        if (raw.isNullOrBlank()) {
            SettingsSchema.createDefaults()
        } else {
            runCatching { json.decodeFromString<NtubePrefsState>(raw) }
                .getOrElse { SettingsSchema.createDefaults() }
        }
    }

    suspend fun save(state: NtubePrefsState) {
        val serialized = json.encodeToString(state)
        context.ntubeDataStore.edit { prefs ->
            prefs[stateKey] = serialized
        }
    }

    suspend fun update(transform: (NtubePrefsState) -> NtubePrefsState) {
        context.ntubeDataStore.edit { prefs ->
            val current = prefs[stateKey]?.let {
                runCatching { json.decodeFromString<NtubePrefsState>(it) }.getOrNull()
            } ?: SettingsSchema.createDefaults()
            val updated = transform(current)
            prefs[stateKey] = json.encodeToString(updated)
        }
    }

    suspend fun resetToDefaults() {
        save(SettingsSchema.createDefaults())
    }
}
