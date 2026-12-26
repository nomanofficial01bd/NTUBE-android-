package com.nomanofficial01.ntube.ui.screens

import androidx.compose.foundation.Image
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
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Subscriptions
import androidx.compose.material.icons.filled.VideoLibrary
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
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.ymString
import com.nomanofficial01.ntube.ui.MainViewModel

@Composable
fun TabBarEditorScreen(viewModel: MainViewModel) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    val tabs = prefs.tabOrder.ifEmpty { SettingsSchema.createDefaults().tabOrder }
    val enabledTabs = tabs.filter { it.enabled }
    val hideLabels = prefs.getBool("YouModHideTabLabels", false)

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = ctx.ymString("MANAGE_TABS"),
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Reorder all 22 YouMod tabs and enable between 1 and 6 active tabs (${enabledTabs.size}/6).",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        // Live Bottom Tab Bar Preview
        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(16.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text(
                        text = "Tab Bar Preview (${enabledTabs.size}/6)",
                        style = MaterialTheme.typography.labelMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .background(Color(0xFF0A0A0A), RoundedCornerShape(14.dp))
                            .padding(vertical = 10.dp, horizontal = 4.dp),
                        horizontalArrangement = Arrangement.SpaceEvenly,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        enabledTabs.forEach { entry ->
                            val meta = SettingsSchema.ALL_TABS.find { it.id == entry.id }
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier.weight(1f)
                            ) {
                                TabIconGraphic(tabId = entry.id, tint = Color.White)
                                if (!hideLabels && entry.id != "create") {
                                    Text(
                                        text = ctx.ymString(meta?.labelKey ?: entry.id, entry.id),
                                        style = MaterialTheme.typography.labelSmall,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis,
                                        color = Color(0xFFD0D0D0)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Column {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(ctx.ymString("HIDE_TAB_LABELS"), modifier = Modifier.weight(1f))
                        Switch(
                            checked = hideLabels,
                            onCheckedChange = { viewModel.setBool("YouModHideTabLabels", it) }
                        )
                    }
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(ctx.ymString("HIDE_TAB_INDI"), modifier = Modifier.weight(1f))
                        Switch(
                            checked = prefs.getBool("YouModHideTabIndicators", false),
                            onCheckedChange = { viewModel.setBool("YouModHideTabIndicators", it) }
                        )
                    }
                }
            }
        }

        itemsIndexed(tabs, key = { _, item -> item.id }) { idx, entry ->
            val meta = SettingsSchema.ALL_TABS.find { it.id == entry.id }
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
                    Box(modifier = Modifier.size(28.dp), contentAlignment = Alignment.Center) {
                        TabIconGraphic(
                            tabId = entry.id,
                            tint = if (entry.enabled) Color.White else Color.Gray
                        )
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        text = label,
                        modifier = Modifier.weight(1f),
                        style = MaterialTheme.typography.bodyMedium,
                        color = if (entry.enabled) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    IconButton(
                        enabled = idx > 0,
                        onClick = {
                            val next = tabs.toMutableList()
                            val item = next.removeAt(idx)
                            next.add(idx - 1, item)
                            viewModel.saveTabOrder(next)
                        }
                    ) {
                        Icon(Icons.Default.ArrowUpward, contentDescription = "Move up", modifier = Modifier.size(18.dp))
                    }
                    IconButton(
                        enabled = idx < tabs.lastIndex,
                        onClick = {
                            val next = tabs.toMutableList()
                            val item = next.removeAt(idx)
                            next.add(idx + 1, item)
                            viewModel.saveTabOrder(next)
                        }
                    ) {
                        Icon(Icons.Default.ArrowDownward, contentDescription = "Move down", modifier = Modifier.size(18.dp))
                    }
                    Switch(
                        checked = entry.enabled,
                        onCheckedChange = { wantsEnabled ->
                            if (wantsEnabled && enabledTabs.size >= 6) {
                                viewModel.showStatus(ctx.ymString("TAB_LIMIT_DESC"))
                            } else if (!wantsEnabled && enabledTabs.size <= 1) {
                                viewModel.showStatus(ctx.ymString("ZERO_TAB_DESC"))
                            } else {
                                val next = tabs.mapIndexed { i, t ->
                                    if (i == idx) t.copy(enabled = wantsEnabled) else t
                                }
                                viewModel.saveTabOrder(next)
                            }
                        }
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }
}

@Composable
private fun TabIconGraphic(tabId: String, tint: Color) {
    val meta = SettingsSchema.ALL_TABS.find { it.id == tabId }
    if (meta?.iconRes != null) {
        Image(
            painter = painterResource(id = meta.iconRes),
            contentDescription = tabId,
            colorFilter = ColorFilter.tint(tint),
            modifier = Modifier.size(22.dp)
        )
        return
    }
    val vector = when (tabId) {
        "home" -> Icons.Default.Home
        "shorts" -> Icons.Default.PlayArrow
        "create" -> Icons.Default.Add
        "subscriptions" -> Icons.Default.Subscriptions
        "library" -> Icons.Default.VideoLibrary
        else -> Icons.Default.Home
    }
    Icon(vector, contentDescription = tabId, tint = tint, modifier = Modifier.size(22.dp))
}
