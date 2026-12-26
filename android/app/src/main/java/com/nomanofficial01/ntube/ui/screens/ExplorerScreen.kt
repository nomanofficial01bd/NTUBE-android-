package com.nomanofficial01.ntube.ui.screens

import android.graphics.Color as AndroidColor
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.OpenInNew
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.nomanofficial01.ntube.data.SbSegment
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.SponsorBlockClient
import com.nomanofficial01.ntube.data.ymString
import com.nomanofficial01.ntube.ui.MainViewModel
import com.nomanofficial01.ntube.ui.SbUiState

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ExplorerScreen(viewModel: MainViewModel) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    val sbState by viewModel.sbState.collectAsState()
    val videoInput by viewModel.videoInput.collectAsState()
    var searchQuery by remember { mutableStateOf("") }

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "SponsorBlock & YouTube",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Look up real community segments via sponsor.ajay.app, share timestamps, or open videos in the official YouTube app.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        // YouTube URL / Video ID Lookup Card
        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(16.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlinedTextField(
                        value = videoInput,
                        onValueChange = { viewModel.setVideoInput(it) },
                        modifier = Modifier.fillMaxWidth(),
                        singleLine = true,
                        label = { Text("YouTube URL or Video ID") },
                        placeholder = { Text("dQw4w9WgXcQ") }
                    )

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
                        Button(
                            onClick = { viewModel.fetchSponsorBlock(videoInput) },
                            modifier = Modifier.weight(1f)
                        ) {
                            Icon(Icons.Default.Refresh, contentDescription = null, modifier = Modifier.size(18.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("Fetch Segments")
                        }
                        OutlinedButton(
                            onClick = { viewModel.openInYouTube(videoInput) }
                        ) {
                            Icon(Icons.Default.OpenInNew, contentDescription = null, modifier = Modifier.size(18.dp))
                            Spacer(modifier = Modifier.width(4.dp))
                            Text("Open")
                        }
                        IconButton(onClick = { viewModel.shareVideoLink(videoInput) }) {
                            Icon(Icons.Default.Share, contentDescription = "Share link")
                        }
                    }

                    FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        prefs.recentVideoIds.take(4).forEach { id ->
                            FilterChip(
                                selected = SponsorBlockClient.extractYouTubeVideoId(videoInput) == id,
                                onClick = { viewModel.fetchSponsorBlock(id) },
                                label = { Text(id, fontFamily = FontFamily.Monospace) }
                            )
                        }
                    }
                }
            }
        }

        // YouTube Search Launcher (official intent)
        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(16.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    OutlinedTextField(
                        value = searchQuery,
                        onValueChange = { searchQuery = it },
                        modifier = Modifier.weight(1f),
                        singleLine = true,
                        label = { Text("Search YouTube") }
                    )
                    Button(onClick = { viewModel.searchYouTube(searchQuery) }) {
                        Icon(Icons.Default.Search, contentDescription = "Search")
                    }
                }
            }
        }

        // SponsorBlock API State
        when (val state = sbState) {
            is SbUiState.Idle -> Unit
            is SbUiState.Loading -> {
                item {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 28.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            CircularProgressIndicator()
                            Spacer(modifier = Modifier.height(10.dp))
                            Text(
                                text = "Fetching segments for ${state.videoId}...",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
            is SbUiState.Empty -> {
                item {
                    Card(
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        shape = RoundedCornerShape(16.dp)
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(20.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            Icon(Icons.Default.Shield, contentDescription = null, tint = MaterialTheme.colorScheme.onSurfaceVariant)
                            Spacer(modifier = Modifier.height(8.dp))
                            Text("No SponsorBlock segments found for ${state.videoId}")
                        }
                    }
                }
            }
            is SbUiState.Error -> {
                item {
                    Card(
                        colors = CardDefaults.cardColors(containerColor = Color(0xFF2B1215)),
                        shape = RoundedCornerShape(16.dp)
                    ) {
                        Text(
                            text = state.message,
                            modifier = Modifier.padding(16.dp),
                            color = Color(0xFFFF8A80),
                            style = MaterialTheme.typography.bodyMedium
                        )
                    }
                }
            }
            is SbUiState.Loaded -> {
                val sbEnabled = prefs.getBool("YouModSBEnabled", true)
                val minDur = prefs.getFloat("YouModSBMinDuration", 0f)
                val activeSegments = state.segments.filter { seg ->
                    sbEnabled && prefs.getSbAction(seg.category) != 0 &&
                        (seg.category == "poi_highlight" || seg.durationSec >= minDur)
                }
                val totalDuration = state.segments.maxOfOrNull { maxOf(it.videoDuration, it.endTime) } ?: 0f
                val skippedTotal = activeSegments
                    .filter { it.category != "poi_highlight" }
                    .sumOf { it.durationSec.toDouble() }
                    .toFloat()

                item {
                    Card(
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        shape = RoundedCornerShape(16.dp)
                    ) {
                        Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "${state.videoId} • ${state.segments.size} segments",
                                    style = MaterialTheme.typography.titleSmall,
                                    fontWeight = FontWeight.SemiBold
                                )
                                if (totalDuration > 0f) {
                                    Text(
                                        text = "Net ${SponsorBlockClient.formatSeconds((totalDuration - skippedTotal).coerceAtLeast(0f))}",
                                        style = MaterialTheme.typography.labelSmall,
                                        color = MaterialTheme.colorScheme.secondary,
                                        fontFamily = FontFamily.Monospace
                                    )
                                }
                            }

                            // Colored SponsorBlock Timeline Bar
                            Canvas(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(14.dp)
                                    .clip(RoundedCornerShape(7.dp))
                                    .background(Color(0xFF2C2C2C))
                            ) {
                                val denom = if (totalDuration > 0f) totalDuration else 1f
                                activeSegments.forEach { seg ->
                                    val meta = SettingsSchema.SB_CATEGORIES.find { it.id == seg.category }
                                    val hex = prefs.getSbColor(seg.category, meta?.defaultColor ?: "#00D400")
                                    val startX = (seg.startTime / denom).coerceIn(0f, 1f) * size.width
                                    val width = ((seg.endTime - seg.startTime) / denom * size.width).coerceAtLeast(4f)
                                    drawRect(
                                        color = parseHexColor(hex),
                                        topLeft = Offset(startX, 0f),
                                        size = Size(width.coerceAtMost(size.width - startX), size.height)
                                    )
                                }
                            }

                            Text(
                                text = "${activeSegments.size} active matching your rules • Tap any segment to open at timestamp",
                                style = MaterialTheme.typography.labelSmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                }

                items(state.segments, key = { it.UUID }) { seg ->
                    SegmentRowCard(
                        segment = seg,
                        colorHex = prefs.getSbColor(
                            seg.category,
                            SettingsSchema.SB_CATEGORIES.find { it.id == seg.category }?.defaultColor ?: "#00D400"
                        ),
                        label = ctx.ymString("SB_CAT_${seg.category}", seg.category),
                        actionLabel = ctx.ymString(SettingsSchema.actionLocKey(prefs.getSbAction(seg.category))),
                        enabled = sbEnabled && prefs.getSbAction(seg.category) != 0,
                        onOpen = { viewModel.openInYouTube(state.videoId, seg.startTime.toInt()) },
                        onShare = { viewModel.shareVideoLink(state.videoId, seg.startTime.toInt()) }
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }
}

@Composable
private fun SegmentRowCard(
    segment: SbSegment,
    colorHex: String,
    label: String,
    actionLabel: String,
    enabled: Boolean,
    onOpen: () -> Unit,
    onShare: () -> Unit
) {
    val swatch = parseHexColor(colorHex)
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onOpen),
        colors = CardDefaults.cardColors(
            containerColor = if (enabled) MaterialTheme.colorScheme.surface else MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
        ),
        shape = RoundedCornerShape(12.dp)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(12.dp)
                    .clip(CircleShape)
                    .background(swatch)
                    .border(1.dp, Color.White.copy(alpha = 0.25f), CircleShape)
            )
            Spacer(modifier = Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = label,
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "${SponsorBlockClient.formatSeconds(segment.startTime)} → ${SponsorBlockClient.formatSeconds(segment.endTime)} (${"%.1f".format(segment.durationSec)}s) • $actionLabel",
                    style = MaterialTheme.typography.labelSmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                    fontFamily = FontFamily.Monospace
                )
            }
            IconButton(onClick = onShare) {
                Icon(Icons.Default.Share, contentDescription = "Share timestamp", modifier = Modifier.size(18.dp))
            }
        }
    }
}

fun parseHexColor(hex: String): Color = runCatching {
    Color(AndroidColor.parseColor(hex))
}.getOrDefault(Color(0xFF00D400))
