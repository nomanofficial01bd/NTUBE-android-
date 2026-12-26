package com.nomanofficial01.ntube.data

import android.content.Context
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.net.Uri
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.IOException
import java.net.URLEncoder
import java.util.concurrent.TimeUnit

sealed class SbResult {
    data class Success(val videoId: String, val segments: List<SbSegment>) : SbResult()
    data class Empty(val videoId: String) : SbResult()
    data class Error(val message: String) : SbResult()
}

class SponsorBlockClient(private val context: Context) {

    private val client = OkHttpClient.Builder()
        .connectTimeout(10, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .build()

    private val json = Json {
        ignoreUnknownKeys = true
        isLenient = true
    }

    fun isNetworkAvailable(): Boolean {
        val cm = context.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager
            ?: return false
        val network = cm.activeNetwork ?: return false
        val caps = cm.getNetworkCapabilities(network) ?: return false
        return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET)
    }

    suspend fun fetchSegments(rawInput: String): SbResult = withContext(Dispatchers.IO) {
        val videoId = extractYouTubeVideoId(rawInput)
        if (videoId.length != 11) {
            return@withContext SbResult.Error("Enter a valid YouTube URL or 11-character video ID.")
        }

        if (!isNetworkAvailable()) {
            return@withContext SbResult.Error("No internet connection. Connect to fetch SponsorBlock segments.")
        }

        val categoriesJson = SettingsSchema.SB_CATEGORIES.joinToString(
            prefix = "[",
            postfix = "]",
            separator = ","
        ) { "\"${it.id}\"" }
        val encodedCats = URLEncoder.encode(categoriesJson, "UTF-8")
        val url = "https://sponsor.ajay.app/api/skipSegments?videoID=${
            URLEncoder.encode(videoId, "UTF-8")
        }&categories=$encodedCats"

        val request = Request.Builder()
            .url(url)
            .header("User-Agent", "NTUBE-Android/2.0.0 (NOMAN OFFICIAL 01)")
            .get()
            .build()

        try {
            client.newCall(request).execute().use { response ->
                when (response.code) {
                    200 -> {
                        val body = response.body?.string().orEmpty()
                        val list = json.decodeFromString<List<SbSegment>>(body)
                        if (list.isEmpty()) SbResult.Empty(videoId)
                        else SbResult.Success(videoId, list)
                    }
                    404 -> SbResult.Empty(videoId)
                    429 -> SbResult.Error("SponsorBlock rate limit reached. Please try again shortly.")
                    else -> SbResult.Error("SponsorBlock API error (HTTP ${response.code}).")
                }
            }
        } catch (e: IOException) {
            SbResult.Error("Network error while contacting sponsor.ajay.app: ${e.localizedMessage ?: "timeout"}")
        } catch (e: Exception) {
            SbResult.Error("Failed to parse SponsorBlock response: ${e.localizedMessage ?: "unknown error"}")
        }
    }

    companion object {
        private val ID_REGEX = Regex("^[a-zA-Z0-9_-]{11}$")

        fun extractYouTubeVideoId(input: String): String {
            val trimmed = input.trim()
            if (ID_REGEX.matches(trimmed)) return trimmed
            // Extract URL inside shared text from YouTube Share Sheet
            val urlMatch = Regex("""https?://\S+""").find(trimmed)?.value ?: trimmed
            return runCatching {
                val uri = Uri.parse(urlMatch)
                val v = uri.getQueryParameter("v")
                if (!v.isNullOrBlank() && ID_REGEX.matches(v)) return v
                val last = uri.lastPathSegment
                if (!last.isNullOrBlank() && ID_REGEX.matches(last)) return last
                trimmed
            }.getOrDefault(trimmed)
        }

        fun formatSeconds(seconds: Float): String {
            val total = seconds.toInt().coerceAtLeast(0)
            val m = total / 60
            val s = total % 60
            return "$m:${s.toString().padStart(2, '0')}"
        }
    }
}
