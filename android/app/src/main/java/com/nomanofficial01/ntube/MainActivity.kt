package com.nomanofficial01.ntube

import android.content.Intent
import android.os.Bundle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.appcompat.app.AppCompatActivity
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Explore
import androidx.compose.material.icons.filled.Layers
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Shield
import androidx.compose.material.icons.filled.Tune
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.navigation.NavType
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import androidx.navigation.navArgument
import com.nomanofficial01.ntube.ui.MainViewModel
import com.nomanofficial01.ntube.ui.screens.ExplorerScreen
import com.nomanofficial01.ntube.ui.screens.OverlayEditorScreen
import com.nomanofficial01.ntube.ui.screens.PreferencesScreen
import com.nomanofficial01.ntube.ui.screens.SectionDetailScreen
import com.nomanofficial01.ntube.ui.screens.SettingsHubScreen
import com.nomanofficial01.ntube.ui.screens.SponsorBlockScreen
import com.nomanofficial01.ntube.ui.screens.TabBarEditorScreen
import com.nomanofficial01.ntube.ui.theme.NtubeTheme

class MainActivity : AppCompatActivity() {

    private val viewModel: MainViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        handleIntent(intent)

        setContent {
            val prefs by viewModel.prefs.collectAsState()
            NtubeTheme(oled = prefs.isOledEnabled()) {
                NtubeAppShell(viewModel = viewModel)
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIntent(intent)
    }

    private fun handleIntent(intent: Intent?) {
        if (intent == null) return
        when (intent.action) {
            Intent.ACTION_SEND -> {
                if (intent.type == "text/plain") {
                    viewModel.handleIncomingSharedText(intent.getStringExtra(Intent.EXTRA_TEXT))
                }
            }
            Intent.ACTION_VIEW -> {
                viewModel.handleIncomingSharedText(intent.dataString)
            }
        }
    }
}

private data class BottomNavDest(
    val route: String,
    val label: String,
    val icon: ImageVector
)

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun NtubeAppShell(viewModel: MainViewModel) {
    val navController = rememberNavController()
    val backStack by navController.currentBackStackEntryAsState()
    val currentRoute = backStack?.destination?.route ?: "explorer"
    val snackbarHostState = remember { SnackbarHostState() }
    val status by viewModel.statusMessage.collectAsState()

    LaunchedEffect(status) {
        status?.let {
            snackbarHostState.showSnackbar(it)
            viewModel.clearStatus()
        }
    }

    val destinations = remember {
        listOf(
            BottomNavDest("explorer", "Sponsor", Icons.Default.Explore),
            BottomNavDest("sponsorblock", "SB Rules", Icons.Default.Shield),
            BottomNavDest("tabbar", "Tabs", Icons.Default.Layers),
            BottomNavDest("settings", "Settings", Icons.Default.Tune),
            BottomNavDest("preferences", "Backup", Icons.Default.Settings)
        )
    }

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        snackbarHost = { SnackbarHost(snackbarHostState) },
        topBar = {
            TopAppBar(
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = MaterialTheme.colorScheme.background,
                    titleContentColor = MaterialTheme.colorScheme.onBackground
                ),
                title = {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Image(
                            painter = painterResource(id = R.drawable.ntube_logo),
                            contentDescription = "NTUBE",
                            modifier = Modifier
                                .size(32.dp)
                                .clip(RoundedCornerShape(8.dp))
                        )
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text(
                                text = "NTUBE",
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "NOMAN OFFICIAL 01",
                                style = MaterialTheme.typography.labelSmall,
                                color = Color(0xFFB0B0B0),
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            )
        },
        bottomBar = {
            NavigationBar(
                containerColor = MaterialTheme.colorScheme.surface
            ) {
                destinations.forEach { dest ->
                    val selected = currentRoute == dest.route ||
                        (dest.route == "settings" && (currentRoute.startsWith("section/") || currentRoute == "overlay"))
                    NavigationBarItem(
                        selected = selected,
                        onClick = {
                            navController.navigate(dest.route) {
                                popUpTo(navController.graph.startDestinationId) {
                                    saveState = true
                                }
                                launchSingleTop = true
                                restoreState = true
                            }
                        },
                        icon = { Icon(dest.icon, contentDescription = dest.label) },
                        label = {
                            Text(
                                text = dest.label,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    )
                }
            }
        }
    ) { innerPadding ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            NavHost(
                navController = navController,
                startDestination = "explorer"
            ) {
                composable("explorer") {
                    ExplorerScreen(viewModel = viewModel)
                }
                composable("sponsorblock") {
                    SponsorBlockScreen(viewModel = viewModel)
                }
                composable("tabbar") {
                    TabBarEditorScreen(viewModel = viewModel)
                }
                composable("overlay") {
                    OverlayEditorScreen(
                        viewModel = viewModel,
                        onBack = { navController.popBackStack() }
                    )
                }
                composable("settings") {
                    SettingsHubScreen(
                        viewModel = viewModel,
                        onOpenSection = { sectionId ->
                            navController.navigate("section/$sectionId")
                        },
                        onOpenOverlayEditor = {
                            navController.navigate("overlay")
                        }
                    )
                }
                composable(
                    route = "section/{sectionId}",
                    arguments = listOf(navArgument("sectionId") { type = NavType.StringType })
                ) { entry ->
                    val sectionId = entry.arguments?.getString("sectionId").orEmpty()
                    SectionDetailScreen(
                        sectionId = sectionId,
                        viewModel = viewModel,
                        onBack = { navController.popBackStack() }
                    )
                }
                composable("preferences") {
                    PreferencesScreen(viewModel = viewModel)
                }
            }
        }
    }
}
