package com.nomanofficial01.ntube.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val YmPurple = Color(0xFF9933E6)
val YmPurpleLight = Color(0xFFC084FC)
val YmRed = Color(0xFFFF0033)

@Composable
fun NtubeTheme(
    oled: Boolean = true,
    content: @Composable () -> Unit
) {
    val bg = if (oled) Color(0xFF000000) else Color(0xFF0F0F0F)
    val surface = if (oled) Color(0xFF0A0A0A) else Color(0xFF181818)
    val surfaceVariant = if (oled) Color(0xFF141414) else Color(0xFF212121)

    val colors = darkColorScheme(
        primary = YmPurple,
        onPrimary = Color.White,
        secondary = YmPurpleLight,
        onSecondary = Color.Black,
        background = bg,
        onBackground = Color(0xFFF5F5F5),
        surface = surface,
        onSurface = Color(0xFFF5F5F5),
        surfaceVariant = surfaceVariant,
        onSurfaceVariant = Color(0xFFB0B0B0),
        outline = Color(0xFF2E2E2E),
        error = Color(0xFFFF5252),
        onError = Color.Black
    )

    MaterialTheme(
        colorScheme = colors,
        content = content
    )
}
