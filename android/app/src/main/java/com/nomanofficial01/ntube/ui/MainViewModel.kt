package com.nomanofficial01.ntube.ui

import android.app.Application
import android.content.ActivityNotFoundException
import android.content.Intent
import android.net.Uri
import androidx.appcompat.app.AppCompatDelegate
import androidx.core.os.LocaleListCompat
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.nomanofficial01.ntube.data.NtubePrefsState
import com.nomanofficial01.ntube.data.OverlayButtonEntry
import com.nomanofficial01.ntube.data.PlistCodec
import com.nomanofficial01.ntube.data.PrefsRepository
import com.nomanofficial01.ntube.data.SbResult
import com.nomanofficial01.ntube.data.SbSegment
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.SponsorBlockClient
import com.nomanofficial01.ntube.data.TabEntry
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.net.URLEncoder

sealed class SbUiState {
    data object Idle : SbUiState()
    data class Loading(val videoId: String) : SbUiState()
    data class Loaded(val videoId: String, val segments: List<SbSegment>) : SbUiState()
    data class Empty(val videoId: String) : SbUiState()
    data class Error(val message: String) : SbUiState()
}

class MainViewModel(application: Application) : AndroidViewModel(application) {

    private val repo = PrefsRepository(application)
    private val sbClient = SponsorBlockClient(application)

    val prefs: StateFlow<NtubePrefsState> = repo.prefsFlow.stateIn(
        scope = viewModelScope,
        started = SharingStarted.WhileSubscribed(5000),
        initialValue = SettingsSchema.createDefaults()
    )

    private val _sbState = MutableStateFlow<SbUiState>(SbUiState.Idle)
    val sbState: StateFlow<SbUiState> = _sbState.asStateFlow()

    private val _videoInput = MutableStateFlow("dQw4w9WgXcQ")
    val videoInput: StateFlow<String> = _videoInput.asStateFlow()

    private val _statusMessage = MutableStateFlow<String?>(null)
    val statusMessage: StateFlow<String?> = _statusMessage.asStateFlow()

    init {
        fetchSponsorBlock("dQw4w9WgXcQ")
    }

    fun clearStatus() {
        _statusMessage.value = null
    }

    fun showStatus(msg: String) {
        _statusMessage.value = msg
    }

    fun setVideoInput(value: String) {
        _videoInput.value = value
    }

    fun handleIncomingSharedText(rawText: String?) {
        if (rawText.isNullOrBlank()) return
        val extracted = SponsorBlockClient.extractYouTubeVideoId(rawText)
        _videoInput.value = extracted
        fetchSponsorBlock(extracted)
    }

    fun fetchSponsorBlock(input: String) {
        val cleanId = SponsorBlockClient.extractYouTubeVideoId(input)
        _videoInput.value = cleanId
        _sbState.value = SbUiState.Loading(cleanId)
        viewModelScope.launch {
            when (val res = sbClient.fetchSegments(cleanId)) {
                is SbResult.Success -> {
                    _sbState.value = SbUiState.Loaded(res.videoId, res.segments)
                    addRecentVideo(res.videoId)
                }
                is SbResult.Empty -> {
                    _sbState.value = SbUiState.Empty(res.videoId)
                    addRecentVideo(res.videoId)
                }
                is SbResult.Error -> {
                    _sbState.value = SbUiState.Error(res.message)
                }
            }
        }
    }

    private fun addRecentVideo(videoId: String) {
        if (videoId.length != 11) return
        viewModelScope.launch {
            repo.update { current ->
                val next = (listOf(videoId) + current.recentVideoIds.filterNot { it == videoId }).take(8)
                current.copy(recentVideoIds = next)
            }
        }
    }

    fun setBool(key: String, value: Boolean) {
        viewModelScope.launch {
            repo.update { it.copy(boolPrefs = it.boolPrefs + (key to value)) }
        }
    }

    fun setInt(key: String, value: Int) {
        viewModelScope.launch {
            repo.update { it.copy(intPrefs = it.intPrefs + (key to value)) }
        }
    }

    fun setFloat(key: String, value: Float) {
        viewModelScope.launch {
            repo.update { it.copy(floatPrefs = it.floatPrefs + (key to value)) }
        }
    }

    fun setString(key: String, value: String) {
        viewModelScope.launch {
            repo.update { it.copy(stringPrefs = it.stringPrefs + (key to value)) }
        }
    }

    fun saveTabOrder(tabs: List<TabEntry>) {
        viewModelScope.launch {
            repo.update { it.copy(tabOrder = tabs) }
        }
    }

    fun saveOverlayOrder(buttons: List<OverlayButtonEntry>) {
        viewModelScope.launch {
            repo.update { it.copy(overlayButtonOrder = buttons) }
        }
    }

    fun setAppLocale(languageTag: String) {
        AppCompatDelegate.setApplicationLocales(LocaleListCompat.forLanguageTags(languageTag))
    }

    fun exportPlistToUri(uri: Uri) {
        viewModelScope.launch {
            val xml = PlistCodec.encode(prefs.value)
            val result = withContext(Dispatchers.IO) {
                runCatching {
                    getApplication<Application>().contentResolver.openOutputStream(uri)?.use { out ->
                        out.write(xml.toByteArray(Charsets.UTF_8))
                    } ?: throw IllegalStateException("Could not open destination file")
                }
            }
            if (result.isSuccess) {
                _statusMessage.value = "Exported YouModPreferences.plist"
            } else {
                _statusMessage.value = "Export failed: ${result.exceptionOrNull()?.localizedMessage ?: "unknown error"}"
            }
        }
    }

    fun importPlistFromUri(uri: Uri) {
        viewModelScope.launch {
            val result = withContext(Dispatchers.IO) {
                runCatching {
                    val xml = getApplication<Application>().contentResolver.openInputStream(uri)?.use { input ->
                        input.bufferedReader(Charsets.UTF_8).readText()
                    } ?: throw IllegalStateException("Could not read selected file")
                    PlistCodec.decodeMerge(xml, prefs.value)
                }
            }
            result.onSuccess { (merged, count) ->
                if (count == 0) {
                    _statusMessage.value = "No YouMod keys found in the selected .plist file"
                } else {
                    repo.save(merged)
                    _statusMessage.value = "Imported $count settings from .plist"
                }
            }.onFailure { err ->
                _statusMessage.value = "Invalid .plist file: ${err.localizedMessage ?: "parse error"}"
            }
        }
    }

    fun buildExportXml(): String = PlistCodec.encode(prefs.value)

    fun resetDefaults() {
        viewModelScope.launch {
            repo.resetToDefaults()
            _statusMessage.value = "Restored default NTUBE settings"
        }
    }

    fun openInYouTube(videoId: String, startSeconds: Int = 0) {
        val ctx = getApplication<Application>()
        val cleanId = SponsorBlockClient.extractYouTubeVideoId(videoId)
        val url = if (startSeconds > 0) {
            "https://youtu.be/$cleanId?t=$startSeconds"
        } else {
            "https://www.youtube.com/watch?v=$cleanId"
        }
        val ytIntent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
            setPackage("com.google.android.youtube")
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        try {
            ctx.startActivity(ytIntent)
        } catch (_: ActivityNotFoundException) {
            runCatching {
                val browserIntent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                }
                ctx.startActivity(browserIntent)
            }.onFailure {
                _statusMessage.value = "No app available to open YouTube links"
            }
        }
    }

    fun searchYouTube(query: String) {
        val trimmed = query.trim()
        if (trimmed.isEmpty()) {
            _statusMessage.value = "Enter a search query"
            return
        }
        val ctx = getApplication<Application>()
        val encoded = URLEncoder.encode(trimmed, "UTF-8")
        val url = "https://www.youtube.com/results?search_query=$encoded"
        val intent = Intent(Intent.ACTION_VIEW, Uri.parse(url)).apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        runCatching {
            ctx.startActivity(intent)
        }.onFailure {
            _statusMessage.value = "Unable to open YouTube search"
        }
    }

    fun shareVideoLink(videoId: String, startSeconds: Int = 0) {
        val ctx = getApplication<Application>()
        val cleanId = SponsorBlockClient.extractYouTubeVideoId(videoId)
        val url = if (startSeconds > 0) {
            "https://youtu.be/$cleanId?t=$startSeconds"
        } else {
            "https://youtu.be/$cleanId"
        }
        val send = Intent(Intent.ACTION_SEND).apply {
            type = "text/plain"
            putExtra(Intent.EXTRA_TEXT, url)
        }
        val chooser = Intent.createChooser(send, "Share YouTube link").apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        ctx.startActivity(chooser)
    }

    fun sharePlistText() {
        val ctx = getApplication<Application>()
        val xml = PlistCodec.encode(prefs.value)
        val send = Intent(Intent.ACTION_SEND).apply {
            type = "text/xml"
            putExtra(Intent.EXTRA_SUBJECT, "YouModPreferences.plist")
            putExtra(Intent.EXTRA_TEXT, xml)
        }
        val chooser = Intent.createChooser(send, "Share YouModPreferences.plist").apply {
            addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        }
        ctx.startActivity(chooser)
    }
}
