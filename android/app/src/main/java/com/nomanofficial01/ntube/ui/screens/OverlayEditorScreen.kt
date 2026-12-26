package com.nomanofficial01.ntube.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.filled.ClosedCaption
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.HighQuality
import androidx.compose.material.icons.filled.Repeat
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material.icons.filled.Speed
import androidx.compose.material.icons.filled.VolumeUp
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.ymString
import com.nomanofficial01.ntube.ui.MainViewModel

@Composable
fun OverlayEditorScreen(
    viewModel: MainViewModel,
    onBack: () -> Unit
) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    val buttons = prefs.overlayButtonOrder.ifEmpty { SettingsSchema.createDefaults().overlayButtonOrder }
    val enabledButtons = buttons.filter { it.enabled }

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Row(verticalAlignment = Alignment.CenterVertically) {
                IconButton(onClick = onBack) {
                    Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                }
                Text(
                    text = ctx.ymString("MANAGE_OVERLAY_BUTTONS"),
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold
                )
            }
            Text(
                text = ctx.ymString("OVERLAY_BUTTON_REORDER_HINT"),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(16.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "Overlay Strip Preview",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(72.dp)
                            .background(Color(0xFF0A0A0A), RoundedCornerShape(12.dp))
                            .padding(10.dp),
                        contentAlignment = Alignment.TopEnd
                    ) {
                        Row(
                            modifier = Modifier
                                .background(Color.Black.copy(alpha = 0.7f), RoundedCornerShape(20.dp))
                                .padding(horizontal = 10.dp, vertical = 6.dp),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            enabledButtons.forEach { btn ->
                                Icon(
                                    imageVector = overlayIcon(btn.id),
                                    contentDescription = btn.id,
                                    tint = Color.White,
                                    modifier = Modifier.size(18.dp)
                                )
                            }
                        }
                    }
                }
            }
        }

        itemsIndexed(buttons, key = { _, item -> item.id }) { idx, entry ->
            val meta = SettingsSchema.ALL_OVERLAY_BUTTONS.find { it.id == entry.id }
            val label = ctx.ymString(meta?.labelKey ?: entry.id, entry.id)

            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(12.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        imageVector = overlayIcon(entry.id),
                        contentDescription = label,
                        tint = if (entry.enabled) Color.White else Color.Gray,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        text = label,
                        modifier = Modifier.weight(1f),
                        style = MaterialTheme.typography.bodyMedium
                    )
                    IconButton(
                        enabled = idx > 0,
                        onClick = {
                            val next = buttons.toMutableList()
                            val item = next.removeAt(idx)
                            next.add(idx - 1, item)
                            viewModel.saveOverlayOrder(next)
                        }
                    ) {
                        Icon(Icons.Default.ArrowUpward, contentDescription = "Move up", modifier = Modifier.size(18.dp))
                    }
                    IconButton(
                        enabled = idx < buttons.lastIndex,
                        onClick = {
                            val next = buttons.toMutableList()
                            val item = next.removeAt(idx)
                            next.add(idx + 1, item)
                            viewModel.saveOverlayOrder(next)
                        }
                    ) {
                        Icon(Icons.Default.ArrowDownward, contentDescription = "Move down", modifier = Modifier.size(18.dp))
                    }
                    Switch(
                        checked = entry.enabled,
                        onCheckedChange = { checked ->
                            val next = buttons.mapIndexed { i, b ->
                                if (i == idx) b.copy(enabled = checked) else b
                            }
                            viewModel.saveOverlayOrder(next)
                        }
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }
}

private fun overlayIcon(id: String): ImageVector = when (id) {
    "sponsorblock.toggle" -> Icons.Default.Shield
    "download.video" -> Icons.Default.Download
    "mute.video" -> Icons.Default.VolumeUp
    "speed.video" -> Icons.Default.Speed
    "quality.video" -> Icons.Default.HighQuality
    "share.video" -> Icons.Default.Share
    "loop.video" -> Icons.Default.Repeat
    "caption.video" -> Icons.Default.ClosedCaption
    else -> Icons.Default.Shield
}
