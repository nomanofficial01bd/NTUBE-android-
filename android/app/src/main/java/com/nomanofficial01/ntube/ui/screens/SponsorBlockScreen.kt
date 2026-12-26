package com.nomanofficial01.ntube.ui.screens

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
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.nomanofficial01.ntube.data.SbCategoryMeta
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.ymString
import com.nomanofficial01.ntube.ui.MainViewModel
import kotlin.math.roundToInt

private val COLOR_PRESETS = listOf(
    "#00D400", "#00FFFF", "#0202ED", "#FF00F7", "#FFFF00",
    "#FF9900", "#0084D6", "#395699", "#FF006A", "#7300FF",
    "#FFFFFF", "#FF3B30"
)

@Composable
fun SponsorBlockScreen(viewModel: MainViewModel) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    var colorDialogCat by remember { mutableStateOf<SbCategoryMeta?>(null) }

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = "SponsorBlock",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = ctx.ymString("SB_DESCRIPTION"),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = ctx.ymString("SB_SECTION_MAIN"),
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.secondary
            )
        }

        items(SettingsSchema.SB_TOGGLES) { (key, titleKey, descKey) ->
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = ctx.ymString(titleKey),
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.Medium
                        )
                        Text(
                            text = ctx.ymString(descKey),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Switch(
                        checked = prefs.getBool(key, false),
                        onCheckedChange = { viewModel.setBool(key, it) }
                    )
                }
            }
        }

        items(SettingsSchema.SB_SLIDERS) { slider ->
            val current = prefs.getFloat(slider.key, slider.defaultValue)
                .let { if (it <= 0f && slider.min > 0f) slider.defaultValue else it }
                .coerceIn(slider.min, slider.max)
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = ctx.ymString(slider.titleKey),
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.Medium
                        )
                        Text(
                            text = "${current.roundToInt()}s",
                            style = MaterialTheme.typography.labelLarge,
                            color = MaterialTheme.colorScheme.secondary
                        )
                    }
                    Slider(
                        value = current,
                        onValueChange = { viewModel.setFloat(slider.key, it.roundToInt().toFloat()) },
                        valueRange = slider.min..slider.max
                    )
                }
            }
        }

        item {
            Spacer(modifier = Modifier.height(6.dp))
            Text(
                text = ctx.ymString("SB_CATEGORIES_HEADER"),
                style = MaterialTheme.typography.labelLarge,
                color = MaterialTheme.colorScheme.secondary
            )
        }

        items(SettingsSchema.SB_CATEGORIES, key = { it.id }) { cat ->
            val currentAction = prefs.getSbAction(cat.id)
            val currentColor = prefs.getSbColor(cat.id, cat.defaultColor)
            val options = if (cat.isHighlight) listOf(0, 4, 2, 3) else listOf(0, 1, 2, 3)
            var expanded by remember { mutableStateOf(false) }

            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(28.dp)
                            .clip(CircleShape)
                            .background(parseHexColor(currentColor))
                            .border(2.dp, Color.White.copy(alpha = 0.5f), CircleShape)
                            .clickable { colorDialogCat = cat }
                    )
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = ctx.ymString("SB_CAT_${cat.id}", cat.id),
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = ctx.ymString("SB_CAT_${cat.id}_DESC", ""),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Box {
                        OutlinedButton(onClick = { expanded = true }) {
                            Text(
                                text = ctx.ymString(SettingsSchema.actionLocKey(currentAction)),
                                style = MaterialTheme.typography.labelSmall
                            )
                        }
                        DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                            options.forEach { act ->
                                DropdownMenuItem(
                                    text = { Text(ctx.ymString(SettingsSchema.actionLocKey(act))) },
                                    onClick = {
                                        viewModel.setInt("YouModSBAction_${cat.id}", act)
                                        expanded = false
                                    }
                                )
                            }
                        }
                    }
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }

    colorDialogCat?.let { cat ->
        ColorPickerDialog(
            title = "${ctx.ymString("SB_CAT_${cat.id}", cat.id)} ${ctx.ymString("SB_SEGMENT_COLOR_SUFFIX")}",
            initialHex = prefs.getSbColor(cat.id, cat.defaultColor),
            onDismiss = { colorDialogCat = null },
            onSelect = { hex ->
                viewModel.setString("YouModSBColor_${cat.id}", hex)
                colorDialogCat = null
            }
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ColorPickerDialog(
    title: String,
    initialHex: String,
    onDismiss: () -> Unit,
    onSelect: (String) -> Unit
) {
    var hexText by remember { mutableStateOf(initialHex.uppercase()) }
    val isValid = Regex("^#[0-9A-Fa-f]{6}$").matches(hexText)

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(title) },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    COLOR_PRESETS.forEach { preset ->
                        Box(
                            modifier = Modifier
                                .size(34.dp)
                                .clip(CircleShape)
                                .background(parseHexColor(preset))
                                .border(
                                    width = if (hexText.equals(preset, ignoreCase = true)) 3.dp else 1.dp,
                                    color = if (hexText.equals(preset, ignoreCase = true)) Color.White else Color.Gray,
                                    shape = CircleShape
                                )
                                .clickable { hexText = preset }
                        )
                    }
                }
                OutlinedTextField(
                    value = hexText,
                    onValueChange = { hexText = it.uppercase().take(7) },
                    singleLine = true,
                    label = { Text("Hex Color (#RRGGBB)") },
                    isError = !isValid
                )
            }
        },
        confirmButton = {
            TextButton(
                enabled = isValid,
                onClick = { onSelect(hexText) }
            ) {
                Text("Apply")
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel")
            }
        }
    )
}
