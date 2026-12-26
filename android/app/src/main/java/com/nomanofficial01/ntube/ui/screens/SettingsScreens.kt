package com.nomanofficial01.ntube.ui.screens

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.Restore
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Upload
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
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
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.nomanofficial01.ntube.data.NtubePrefsState
import com.nomanofficial01.ntube.data.SettingItemDef
import com.nomanofficial01.ntube.data.SettingRowType
import com.nomanofficial01.ntube.data.SettingsSchema
import com.nomanofficial01.ntube.data.ymString
import com.nomanofficial01.ntube.ui.MainViewModel
import kotlin.math.roundToInt

@Composable
fun SettingsHubScreen(
    viewModel: MainViewModel,
    onOpenSection: (String) -> Unit,
    onOpenOverlayEditor: () -> Unit
) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    var query by remember { mutableStateOf("") }
    var langExpanded by remember { mutableStateOf(false) }

    val q = query.trim().lowercase()
    val searchMatches = remember(q, prefs) {
        if (q.isEmpty()) emptyList()
        else SettingsSchema.SECTIONS.flatMap { section ->
            section.items.filter { item ->
                item.type != SettingRowType.HEADER &&
                    SettingsSchema.evaluateVisibility(item.conditions, prefs) &&
                    "${ctx.ymString(item.titleKey)} ${item.subtitleKey?.let { ctx.ymString(it) }.orEmpty()}"
                        .lowercase()
                        .contains(q)
            }
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = ctx.ymString("SETTINGS"),
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Spacer(modifier = Modifier.height(8.dp))
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                label = { Text(ctx.ymString("SEARCH_DESC")) }
            )
        }

        if (q.isNotEmpty()) {
            items(searchMatches, key = { it.id }) { item ->
                SettingItemRow(item = item, prefs = prefs, viewModel = viewModel)
            }
        } else {
            // Language selector (all 9 migrated locales)
            item {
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
                            Text(ctx.ymString("LANGUAGE"), fontWeight = FontWeight.Medium)
                            Text(
                                text = "9 migrated YouMod language packs",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Box {
                            OutlinedButton(onClick = { langExpanded = true }) {
                                Text("Select")
                            }
                            DropdownMenu(expanded = langExpanded, onDismissRequest = { langExpanded = false }) {
                                SettingsSchema.SUPPORTED_LOCALES.forEach { loc ->
                                    DropdownMenuItem(
                                        text = { Text(loc.displayName) },
                                        onClick = {
                                            viewModel.setAppLocale(loc.tag)
                                            langExpanded = false
                                        }
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // Overlay button editor shortcut
            item {
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenOverlayEditor() },
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(ctx.ymString("MANAGE_OVERLAY_BUTTONS"), fontWeight = FontWeight.Medium)
                            Text(
                                text = ctx.ymString("MANAGE_OVERLAY_BUTTONS_DESC"),
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Icon(Icons.Default.ChevronRight, contentDescription = null)
                    }
                }
            }

            items(SettingsSchema.SECTIONS, key = { it.id }) { section ->
                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onOpenSection(section.id) },
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 14.dp, vertical = 14.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(modifier = Modifier.weight(1f)) {
                            Text(ctx.ymString(section.titleKey), fontWeight = FontWeight.Medium)
                            Text(
                                text = "${section.items.count { it.type != SettingRowType.HEADER }} options",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Icon(Icons.Default.ChevronRight, contentDescription = null)
                    }
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }
}

@Composable
fun SectionDetailScreen(
    sectionId: String,
    viewModel: MainViewModel,
    onBack: () -> Unit
) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    val section = SettingsSchema.SECTIONS.find { it.id == sectionId } ?: return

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
                    text = ctx.ymString(section.titleKey),
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        items(
            section.items.filter { SettingsSchema.evaluateVisibility(it.conditions, prefs) },
            key = { it.id }
        ) { item ->
            SettingItemRow(item = item, prefs = prefs, viewModel = viewModel)
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }
}

@Composable
private fun SettingItemRow(
    item: SettingItemDef,
    prefs: NtubePrefsState,
    viewModel: MainViewModel
) {
    val ctx = LocalContext.current
    val title = ctx.ymString(item.titleKey)
    val subtitle = item.subtitleKey?.let { ctx.ymString(it) }

    if (item.type == SettingRowType.HEADER) {
        Text(
            text = title,
            style = MaterialTheme.typography.labelLarge,
            color = MaterialTheme.colorScheme.secondary,
            modifier = Modifier.padding(top = 8.dp, bottom = 2.dp, start = 4.dp)
        )
        return
    }

    val key = item.prefKey ?: return

    Card(
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
        shape = RoundedCornerShape(14.dp)
    ) {
        when (item.type) {
            SettingRowType.TOGGLE -> {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(title, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Medium)
                        if (!subtitle.isNullOrBlank()) {
                            Text(subtitle, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                    Spacer(modifier = Modifier.width(10.dp))
                    Switch(
                        checked = prefs.getBool(key, item.defaultBool),
                        onCheckedChange = { viewModel.setBool(key, it) }
                    )
                }
            }
            SettingRowType.PICKER, SettingRowType.TEXT_SEGMENT -> {
                var expanded by remember { mutableStateOf(false) }
                val current = prefs.getInt(key, item.defaultInt).coerceIn(0, (item.options.size - 1).coerceAtLeast(0))
                val currentLabel = item.options.getOrNull(current)?.let {
                    it.rawLabel ?: it.labelKey?.let { k -> ctx.ymString(k) }.orEmpty()
                }.orEmpty()
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 14.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(title, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Medium)
                        if (!subtitle.isNullOrBlank()) {
                            Text(subtitle, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                    Box {
                        OutlinedButton(onClick = { expanded = true }) {
                            Text(currentLabel, style = MaterialTheme.typography.labelSmall)
                        }
                        DropdownMenu(expanded = expanded, onDismissRequest = { expanded = false }) {
                            item.options.forEachIndexed { idx, opt ->
                                val label = opt.rawLabel ?: opt.labelKey?.let { k -> ctx.ymString(k) }.orEmpty()
                                DropdownMenuItem(
                                    text = { Text(label) },
                                    onClick = {
                                        viewModel.setInt(key, idx)
                                        expanded = false
                                    }
                                )
                            }
                        }
                    }
                }
            }
            SettingRowType.SLIDER -> {
                val current = prefs.getFloat(key, item.defaultFloat)
                    .let { if (it <= 0f && item.min > 0f) item.defaultFloat else it }
                    .coerceIn(item.min, item.max)
                Column(modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) {
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                        Text(title, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Medium)
                        Text(
                            text = "${current.roundToInt()}${item.unitSuffix}",
                            style = MaterialTheme.typography.labelLarge,
                            color = MaterialTheme.colorScheme.secondary
                        )
                    }
                    Slider(
                        value = current,
                        onValueChange = { viewModel.setFloat(key, it.roundToInt().toFloat()) },
                        valueRange = item.min..item.max
                    )
                }
            }
            SettingRowType.HEADER -> Unit
        }
    }
}

@Composable
fun PreferencesScreen(viewModel: MainViewModel) {
    val ctx = LocalContext.current
    val prefs by viewModel.prefs.collectAsState()
    var confirmReset by remember { mutableStateOf(false) }

    val exportLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.CreateDocument("application/xml")
    ) { uri ->
        if (uri != null) viewModel.exportPlistToUri(uri)
    }

    val importLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) viewModel.importPlistFromUri(uri)
    }

    val xmlPreview = remember(prefs) { viewModel.buildExportXml() }

    LazyColumn(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                text = ctx.ymString("PERFER_HEADER"),
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Import/export iOS-compatible .plist configurations via Android Storage Access Framework.",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }

        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { exportLauncher.launch("YouModPreferences.plist") },
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.Download, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text(ctx.ymString("EXPORT"), fontWeight = FontWeight.Medium)
                        Text(ctx.ymString("EXPORT_DESC"), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }

        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { importLauncher.launch(arrayOf("*/*")) },
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.Upload, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text(ctx.ymString("IMPORT"), fontWeight = FontWeight.Medium)
                        Text(ctx.ymString("IMPORT_DESC"), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }

        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { viewModel.sharePlistText() },
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.Share, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text("Share .plist via Share Sheet", fontWeight = FontWeight.Medium)
                        Text("Send your configuration XML to another app or device", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }

        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { confirmReset = true },
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Row(modifier = Modifier.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Default.Restore, contentDescription = null, tint = MaterialTheme.colorScheme.error)
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text(ctx.ymString("RESTORE"), fontWeight = FontWeight.Medium)
                        Text(ctx.ymString("RESTORE_DESC"), style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }

        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    Text("Platform Notes", style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.SemiBold)
                    Text(
                        text = "NTUBE v2.0.0 by NOMAN OFFICIAL 01 uses compliant Android APIs: live SponsorBlock segment lookup, YouTube app intents, Share Sheet, deep links, DataStore persistence, and SAF .plist backup/restore. Modifying the official YouTube Android app binary, ad blocking, unauthorized downloading, and unofficial background YouTube playback are intentionally not implemented.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        item {
            Card(
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                shape = RoundedCornerShape(14.dp)
            ) {
                Column(modifier = Modifier.padding(14.dp)) {
                    Text("XML Preview", style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.secondary)
                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        text = xmlPreview.take(1200) + if (xmlPreview.length > 1200) "\n..." else "",
                        style = MaterialTheme.typography.bodySmall,
                        fontFamily = FontFamily.Monospace,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }
        }

        item { Spacer(modifier = Modifier.height(16.dp)) }
    }

    if (confirmReset) {
        AlertDialog(
            onDismissRequest = { confirmReset = false },
            title = { Text(ctx.ymString("WARNING")) },
            text = { Text(ctx.ymString("RESETDEFAULT")) },
            confirmButton = {
                TextButton(
                    onClick = {
                        viewModel.resetDefaults()
                        confirmReset = false
                    }
                ) {
                    Text(ctx.ymString("YES"))
                }
            },
            dismissButton = {
                TextButton(onClick = { confirmReset = false }) {
                    Text(ctx.ymString("CANCEL"))
                }
            }
        )
    }
}
