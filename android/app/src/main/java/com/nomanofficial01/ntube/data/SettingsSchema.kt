package com.nomanofficial01.ntube.data

import com.nomanofficial01.ntube.R

object SettingsSchema {

    val SUPPORTED_LOCALES: List<LocaleOption> = listOf(
        LocaleOption("en", "English"),
        LocaleOption("fr", "Français"),
        LocaleOption("it", "Italiano"),
        LocaleOption("ko", "한국어"),
        LocaleOption("ru", "Русский"),
        LocaleOption("th", "ไทย"),
        LocaleOption("tr", "Türkçe"),
        LocaleOption("vi", "Tiếng Việt"),
        LocaleOption("zh-CN", "简体中文")
    )

    val ALL_TABS: List<TabMeta> = listOf(
        TabMeta("home", "HOME_TAB"),
        TabMeta("shorts", "SHORTS_TAB"),
        TabMeta("create", "CREATE_TAB"),
        TabMeta("subscriptions", "SUBSCRIPTIONS_TAB"),
        TabMeta("library", "LIBRARY_TAB"),
        TabMeta("history", "HISTORY_TAB", R.drawable.ic_tab_history, R.drawable.ic_tab_history_selected),
        TabMeta("gaming", "GAMING_TAB", R.drawable.ic_tab_gaming, R.drawable.ic_tab_gaming_selected),
        TabMeta("sports", "SPORTS_TAB", R.drawable.ic_tab_sports, R.drawable.ic_tab_sports_selected),
        TabMeta("notifications", "NOTI_TAB", R.drawable.ic_tab_noti, R.drawable.ic_tab_noti_selected),
        TabMeta("news", "NEWS_TAB", R.drawable.ic_tab_news, R.drawable.ic_tab_news_selected),
        TabMeta("music", "MUSIC_TAB", R.drawable.ic_tab_music, R.drawable.ic_tab_music_selected),
        TabMeta("watchlater", "WATCH_LATER_TAB", R.drawable.ic_tab_watchlater, R.drawable.ic_tab_watchlater_selected),
        TabMeta("playlist", "PLAYLIST_TAB", R.drawable.ic_tab_playlist, R.drawable.ic_tab_playlist_selected),
        TabMeta("like", "LIKE_TAB", R.drawable.ic_tab_like, R.drawable.ic_tab_like_selected),
        TabMeta("live", "LIVE_TAB", R.drawable.ic_tab_live, R.drawable.ic_tab_live_selected),
        TabMeta("post", "POST_TAB", R.drawable.ic_tab_post, R.drawable.ic_tab_post_selected),
        TabMeta("video", "VIDEO_TAB", R.drawable.ic_tab_video, R.drawable.ic_tab_video_selected),
        TabMeta("movie", "MOVIE_TAB", R.drawable.ic_tab_movie, R.drawable.ic_tab_movie_selected),
        TabMeta("course", "COURSE_TAB", R.drawable.ic_tab_course, R.drawable.ic_tab_course_selected),
        TabMeta("minigame", "MINIGAME_TAB", R.drawable.ic_tab_minigame, R.drawable.ic_tab_minigame_selected),
        TabMeta("fashion", "FASHION_TAB", R.drawable.ic_tab_fashion, R.drawable.ic_tab_fashion_selected),
        TabMeta("learning", "LEARNING_TAB", R.drawable.ic_tab_learning, R.drawable.ic_tab_learning_selected)
    )

    val ALL_OVERLAY_BUTTONS: List<OverlayButtonMeta> = listOf(
        OverlayButtonMeta("sponsorblock.toggle", "SPONSORBLOCK_BUTTON"),
        OverlayButtonMeta("download.video", "DOWNLOAD_BUTTON"),
        OverlayButtonMeta("mute.video", "MUTE_BUTTON"),
        OverlayButtonMeta("speed.video", "SPEED_BUTTON"),
        OverlayButtonMeta("quality.video", "QUALITY_BUTTON"),
        OverlayButtonMeta("share.video", "SHARE_BUTTON"),
        OverlayButtonMeta("loop.video", "LOOP_BUTTON"),
        OverlayButtonMeta("caption.video", "CAPTION_BUTTON")
    )

    val SB_CATEGORIES: List<SbCategoryMeta> = listOf(
        SbCategoryMeta("sponsor", 1, "#00D400"),
        SbCategoryMeta("intro", 0, "#00FFFF"),
        SbCategoryMeta("outro", 0, "#0202ED"),
        SbCategoryMeta("interaction", 0, "#FF00F7"),
        SbCategoryMeta("selfpromo", 0, "#FFFF00"),
        SbCategoryMeta("music_offtopic", 0, "#FF9900"),
        SbCategoryMeta("preview", 0, "#0084D6"),
        SbCategoryMeta("hook", 0, "#395699"),
        SbCategoryMeta("poi_highlight", 0, "#FF006A", isHighlight = true),
        SbCategoryMeta("filler", 0, "#7300FF")
    )

    val SB_TOGGLES: List<Triple<String, String, String>> = listOf(
        Triple("YouModSBEnabled", "SB_ENABLE", "SB_ENABLE_DESC"),
        Triple("YouModSBShowButton", "SB_SHOW_BUTTON", "SB_SHOW_BUTTON_DESC"),
        Triple("YouModSBShowNotifications", "SB_SHOW_NOTIFICATIONS", "SB_SHOW_NOTIFICATIONS_DESC"),
        Triple("YouModSBSegmentsInPlayer", "SB_SEGMENTS_IN_PLAYER", "SB_SEGMENTS_IN_PLAYER_DESC"),
        Triple("YouModSBSegmentsInFeed", "SB_SEGMENTS_IN_FEED", "SB_SEGMENTS_IN_FEED_DESC"),
        Triple("YouModSBSegmentsInMiniPlayer", "SB_SEGMENTS_IN_MINIPLAYER", "SB_SEGMENTS_IN_MINIPLAYER_DESC"),
        Triple("YouModSBAudioNotification", "SB_HAPTIC_FEEDBACK", "SB_HAPTIC_FEEDBACK_DESC"),
        Triple("YouModSBShowDuration", "SB_SHOW_DURATION", "SB_SHOW_DURATION_DESC")
    )

    data class SbSliderDef(
        val key: String,
        val titleKey: String,
        val min: Float,
        val max: Float,
        val defaultValue: Float
    )

    val SB_SLIDERS: List<SbSliderDef> = listOf(
        SbSliderDef("YouModSBSkipAlertDuration", "SB_SKIP_ALERT_DURATION", 2f, 20f, 4f),
        SbSliderDef("YouModSBUnskipAlertDuration", "SB_UNSKIP_ALERT_DURATION", 2f, 20f, 4f),
        SbSliderDef("YouModSBMinDuration", "SB_MIN_DURATION_SLIDER", 0f, 60f, 0f)
    )

    private val QUALITY_OPTIONS = listOf(
        SettingOption(labelKey = "DEFAULT"),
        SettingOption(labelKey = "BEST"),
        SettingOption(rawLabel = "2160p"),
        SettingOption(rawLabel = "1440p"),
        SettingOption(rawLabel = "1080p"),
        SettingOption(rawLabel = "720p"),
        SettingOption(rawLabel = "480p"),
        SettingOption(rawLabel = "360p"),
        SettingOption(rawLabel = "240p"),
        SettingOption(rawLabel = "144p")
    )

    private val SPEED_HOLD_OPTIONS = listOf(
        SettingOption(labelKey = "DEFAULT"),
        SettingOption(rawLabel = "0.25x"),
        SettingOption(rawLabel = "0.5x"),
        SettingOption(rawLabel = "0.75x"),
        SettingOption(rawLabel = "1x"),
        SettingOption(rawLabel = "1.25x"),
        SettingOption(rawLabel = "1.5x"),
        SettingOption(rawLabel = "1.75x"),
        SettingOption(rawLabel = "2x"),
        SettingOption(rawLabel = "3x"),
        SettingOption(rawLabel = "4x"),
        SettingOption(rawLabel = "5x")
    )

    private val SPEED_DEFAULT_OPTIONS =
        listOf(SettingOption(labelKey = "DISABLED")) + SPEED_HOLD_OPTIONS.drop(1)

    val SECTIONS: List<SettingSectionDef> = listOf(
        SettingSectionDef(
            id = "appearance",
            titleKey = "APPEARANCE",
            items = listOf(
                SettingItemDef("ap-oled", SettingRowType.TOGGLE, "OLED_THEME", "OLED_THEME_DESC", "YouModEnablesOLEDTheme", defaultBool = true),
                SettingItemDef("ap-oled-kb", SettingRowType.TOGGLE, "OLED_KEYBOARD", "OLED_KEYBOARD_DESC", "YouModEnablesOLEDKeyboard")
            )
        ),
        SettingSectionDef(
            id = "navbar",
            titleKey = "NAVBAR",
            items = listOf(
                SettingItemDef("nb-sticky", SettingRowType.TOGGLE, "STICKY_NAVBAR", "STICKY_NAVBAR_DESC", "YouModStickyNavBar"),
                SettingItemDef("nb-noti", SettingRowType.TOGGLE, "HIDE_NOTIFICATION_BUTTON", "HIDE_NOTIFICATION_BUTTON_DESC", "YouModHideNotificationButton"),
                SettingItemDef("nb-search", SettingRowType.TOGGLE, "HIDE_SEARCH_BUTTON", "HIDE_SEARCH_BUTTON_DESC", "YouModHideSearchButton"),
                SettingItemDef("nb-voice", SettingRowType.TOGGLE, "HIDE_VOICE_SEARCH_BUTTON", "HIDE_VOICE_SEARCH_BUTTON_DESC", "YouModHideVoiceSearchButton"),
                SettingItemDef("nb-cast", SettingRowType.TOGGLE, "HIDE_CAST_BUTTON_NAVBAR", "HIDE_CAST_BUTTON_NAVBAR_DESC", "YouModHideCastButtonNavigationBar"),
                SettingItemDef(
                    "nb-logo", SettingRowType.PICKER, "NAVIGATION_ICON", "NAVIGATION_ICON_DESC", "YouModYTLogoIndex",
                    options = listOf(
                        SettingOption(labelKey = "DEFAULT"),
                        SettingOption(labelKey = "PREMIUM"),
                        SettingOption(labelKey = "YOUTUBE"),
                        SettingOption(labelKey = "REMOVE_YTLOGO")
                    ),
                    defaultInt = 1
                )
            )
        ),
        SettingSectionDef(
            id = "feed",
            titleKey = "FEED",
            items = listOf(
                SettingItemDef("fd-subbar", SettingRowType.TOGGLE, "HIDE_SUBBAR", "HIDE_SUBBAR_DESC", "YouModHideSubbar"),
                SettingItemDef("fd-hori", SettingRowType.TOGGLE, "HIDE_HORI_SHELF", "HIDE_HORI_SHELF_DESC", "YouModHideHoriShelf"),
                SettingItemDef("fd-music", SettingRowType.TOGGLE, "HIDE_MUSIC_PLAYLISTS", "HIDE_MUSIC_PLAYLISTS_DESC", "YouModHideGenMusicShelf"),
                SettingItemDef("fd-surveys", SettingRowType.TOGGLE, "HIDE_SURVEYS", "HIDE_SURVEYS_DESC", "YouModHideSurveys"),
                SettingItemDef("fd-posts", SettingRowType.TOGGLE, "HIDE_FEED_POST", "HIDE_FEED_POST_DESC", "YouModHideFeedPost"),
                SettingItemDef("fd-playables", SettingRowType.TOGGLE, "HIDE_PLAYABLES", "HIDE_PLAYABLES_DESC", "YouModHidePlayables"),
                SettingItemDef("fd-shorts", SettingRowType.TOGGLE, "HIDE_SHORTS_SHELF", "HIDE_SHORTS_SHELF_DESC", "YouModHideShortsShelf"),
                SettingItemDef("fd-keep-shorts", SettingRowType.TOGGLE, "KEEP_SHORTS_SUBSCRIPT", "KEEP_SHORTS_SUBSCRIPT_DESC", "YouModKeepShortsSubscript"),
                SettingItemDef("fd-search-his", SettingRowType.TOGGLE, "HIDE_SEARCH_HISTORY", "HIDE_SEARCH_HISTORY_DESC", "YouModHideSearchHistoryAndSuggestions"),
                SettingItemDef("fd-comm-btn", SettingRowType.TOGGLE, "REMOVE_CHANNEL_COMMUNITY_BUTTON", "REMOVE_CHANNEL_COMMUNITY_BUTTON_DESC", "YouModRemoveChannelCommunityButton"),
                SettingItemDef("fd-sponsor-btn", SettingRowType.TOGGLE, "REMOVE_CHANNEL_SPONSOR_BUTTON", "REMOVE_CHANNEL_SPONSOR_BUTTON_DESC", "YouModRemoveChannelSponsorAll")
            )
        ),
        SettingSectionDef(
            id = "player",
            titleKey = "PLAYER",
            items = listOf(
                SettingItemDef("pl-wifi-q", SettingRowType.PICKER, "QUALITY_WIFI", "QUALITY_WIFI_DESC", "YouModWifiQualityIndex", QUALITY_OPTIONS),
                SettingItemDef("pl-cell-q", SettingRowType.PICKER, "QUALITY_CELLULAR", "QUALITY_CELLULAR_DESC", "YouModCellQualityIndex", QUALITY_OPTIONS),
                SettingItemDef("pl-lp-q", SettingRowType.PICKER, "QUALITY_LOW_POWER", "QUALITY_LOW_POWER_DESC", "YouModLowPowerQualityIndex", QUALITY_OPTIONS),
                SettingItemDef("pl-hold-spd", SettingRowType.PICKER, "HOLD_TO_SPEED", "HOLD_TO_SPEED_DESC", "YouModHoldToSpeedIndex", SPEED_HOLD_OPTIONS),
                SettingItemDef(
                    "pl-lock-spd", SettingRowType.TOGGLE, "LOCK_SPEED", "LOCK_SPEED_DESC", "YouModLockSpeed",
                    conditions = listOf(VisibilityCondition(VisibilityOp.INT_GREATER_THAN, key = "YouModHoldToSpeedIndex", intValue = 0))
                ),
                SettingItemDef("pl-h-ui", SettingRowType.HEADER, "INTERFACE"),
                SettingItemDef("pl-hide-autoplay", SettingRowType.TOGGLE, "HIDE_AUTOPLAY", "HIDE_AUTOPLAY_DESC", "YouModHideAutoPlayToggle"),
                SettingItemDef("pl-hide-full-title", SettingRowType.TOGGLE, "HIDE_FULL_VID_TITLE", "HIDE_FULL_VID_TITLE_DESC", "YouModHideFullscreenVideoTitle"),
                SettingItemDef("pl-hide-cap-btn", SettingRowType.TOGGLE, "HIDE_CAPTIONS_BUTTON", "HIDE_CAPTIONS_BUTTON_DESC", "YouModHideCaptionsButton"),
                SettingItemDef("pl-hide-cast", SettingRowType.TOGGLE, "HIDE_CAST_BUTTON_PLAYER", "HIDE_CAST_BUTTON_PLAYER_DESC", "YouModHideCastButtonPlayer"),
                SettingItemDef("pl-hide-prevnext", SettingRowType.TOGGLE, "HIDE_NEXT_AND_PREV_BUTTON", "HIDE_NEXT_AND_PREV_BUTTON_DESC", "YouModHideNextAndPrevButtons"),
                SettingItemDef(
                    "pl-rep-prevnext", SettingRowType.TOGGLE, "REPLACE_PREVNEXT_BUTTONS", "REPLACE_PREVNEXT_BUTTONS_DESC", "YouModReplacePrevNextButtons",
                    conditions = listOf(VisibilityCondition(VisibilityOp.BOOL_EQUALS, key = "YouModHideNextAndPrevButtons", boolValue = false))
                ),
                SettingItemDef("pl-rem-ambient", SettingRowType.TOGGLE, "REMOVE_AMBIANT", "REMOVE_AMBIANT_DESC", "YouModRemoveAmbiantColors"),
                SettingItemDef("pl-rem-dark", SettingRowType.TOGGLE, "REMOVE_DARK_OVERLAY", "REMOVE_DARK_OVERLAY_DESC", "YouModRemoveDarkOverlay"),
                SettingItemDef("pl-hide-end", SettingRowType.TOGGLE, "HIDE_END_SCREEN", "HIDE_END_SCREEN_DESC", "YouModHideEndScreenCards"),
                SettingItemDef("pl-hide-sug", SettingRowType.TOGGLE, "HIDE_SUGGESTED_VIDEO", "HIDE_SUGGESTED_VIDEO_DESC", "YouModHideSuggestedVideoOnFinish"),
                SettingItemDef("pl-hide-paid", SettingRowType.TOGGLE, "HIDE_PAID_OVERLAY", "HIDE_PAID_OVERLAY_DESC", "YouModHidePaidPromoOverlay"),
                SettingItemDef("pl-hide-wm", SettingRowType.TOGGLE, "HIDE_WATERMARK", "HIDE_WATERMARK_DESC", "YouModHideWaterMark"),
                SettingItemDef("pl-force-seek", SettingRowType.TOGGLE, "FORCE_SEEKBAR", "FORCE_SEEKBAR_DESC", "YouModAlwaysShowSeekbar"),
                SettingItemDef("pl-hide-rel", SettingRowType.TOGGLE, "HIDE_RELATED_VIDEOS", "HIDE_RELATED_VIDEOS_DESC", "YouModHideRelatedVideos"),
                SettingItemDef("pl-hide-cmt", SettingRowType.TOGGLE, "HIDE_COMMENTS_SECTION", "HIDE_COMMENTS_SECTION_DESC", "YouModHideCommentsSection"),
                SettingItemDef("pl-hide-cmtp", SettingRowType.TOGGLE, "HIDE_COMMENTS_PREVIEW", "HIDE_COMMENTS_PREVIEW_DESC", "YouModHideCommentsPreview"),
                SettingItemDef("pl-rm-like", SettingRowType.TOGGLE, "REMOVE_VIDEO_LIKE_BUTTON", "REMOVE_VIDEO_LIKE_BUTTON_DESC", "YouModRemoveVideoLikeButton"),
                SettingItemDef("pl-rm-dis", SettingRowType.TOGGLE, "REMOVE_VIDEO_DISLIKE_BUTTON", "REMOVE_VIDEO_DISLIKE_BUTTON_DESC", "YouModRemoveVideoDislikeButton"),
                SettingItemDef("pl-rm-share", SettingRowType.TOGGLE, "REMOVE_VIDEO_SHARE_BUTTON", "REMOVE_VIDEO_SHARE_BUTTON_DESC", "YouModRemoveVideoShareButton"),
                SettingItemDef("pl-rm-save", SettingRowType.TOGGLE, "REMOVE_VIDEO_SAVE_BUTTON", "REMOVE_VIDEO_SAVE_BUTTON_DESC", "YouModRemoveVideoSaveButton"),
                SettingItemDef("pl-rm-dl", SettingRowType.TOGGLE, "REMOVE_VIDEO_DOWNLOAD_BUTTON", "REMOVE_VIDEO_DOWNLOAD_BUTTON_DESC", "YouModRemoveVideoDownloadButton"),
                SettingItemDef("pl-rm-clip", SettingRowType.TOGGLE, "REMOVE_VIDEO_CLIP_BUTTON", "REMOVE_VIDEO_CLIP_BUTTON_DESC", "YouModRemoveVideoClipButton"),
                SettingItemDef("pl-rm-remix", SettingRowType.TOGGLE, "REMOVE_VIDEO_REMIX_BUTTON", "REMOVE_VIDEO_REMIX_BUTTON_DESC", "YouModRemoveVideoRemixButton"),
                SettingItemDef("pl-rm-chat", SettingRowType.TOGGLE, "REMOVE_VIDEO_LIVE_CHAT_BUTTON", "REMOVE_VIDEO_LIVE_CHAT_BUTTON_DESC", "YouModRemoveVideoLiveChatButton"),
                SettingItemDef("pl-h-cc", SettingRowType.HEADER, "CONTROL_CENTER"),
                SettingItemDef("pl-skip-b", SettingRowType.TOGGLE, "SKIP_BACKWARD", "SKIP_BACKWARD_DESC", "YouModSkipBackwardEnabled"),
                SettingItemDef(
                    "pl-rew-s", SettingRowType.SLIDER, "REWIND_SECONDS", prefKey = "YouModRewindSeconds",
                    min = 5f, max = 60f, step = 5f, defaultFloat = 10f,
                    conditions = listOf(VisibilityCondition(VisibilityOp.BOOL_EQUALS, key = "YouModSkipBackwardEnabled", boolValue = true))
                ),
                SettingItemDef("pl-skip-f", SettingRowType.TOGGLE, "SKIP_FORWARD", "SKIP_FORWARD_DESC", "YouModSkipForwardEnabled"),
                SettingItemDef(
                    "pl-fwd-s", SettingRowType.SLIDER, "FORWARD_SECONDS", prefKey = "YouModForwardSeconds",
                    min = 5f, max = 60f, step = 5f, defaultFloat = 10f,
                    conditions = listOf(VisibilityCondition(VisibilityOp.BOOL_EQUALS, key = "YouModSkipForwardEnabled", boolValue = true))
                ),
                SettingItemDef("pl-h-act", SettingRowType.HEADER, "PLAYER_ACTIONS"),
                SettingItemDef("pl-def-spd", SettingRowType.PICKER, "DEFAULT_SPEED", "DEFAULT_SPEED_DESC", "YouModAutoSpeedIndex", SPEED_DEFAULT_OPTIONS),
                SettingItemDef("pl-auto-fs", SettingRowType.TOGGLE, "AUTO_FULLSCREEN", "AUTO_FULLSCREEN_DESC", "YouModAutoFullScreen"),
                SettingItemDef("pl-auto-efs", SettingRowType.TOGGLE, "AUTO_EXIT_FULLSCREEN", "AUTO_EXIT_FULLSCREEN_DESC", "YouModAutoExitFullScreen"),
                SettingItemDef("pl-tap-seek", SettingRowType.TOGGLE, "TAP_TO_SEEK", "TAP_TO_SEEK_DESC", "YouModTapToSeek")
            )
        ),
        SettingSectionDef(
            id = "shorts",
            titleKey = "SHORTS",
            items = listOf(
                SettingItemDef(
                    "sh-action", SettingRowType.TEXT_SEGMENT, "SHORTS_ACTION", prefKey = "YouModMakeAShortsAction",
                    options = listOf(
                        SettingOption(labelKey = "LOOP"),
                        SettingOption(labelKey = "SKIP_TO_NEXT_SHORTS"),
                        SettingOption(labelKey = "PAUSE_SHORTS")
                    )
                ),
                SettingItemDef("sh-qual", SettingRowType.TOGGLE, "ENABLES_SHORTS_QUALITY", "ENABLES_SHORTS_QUALITY_DESC", "YouModEnablesShortsQuality"),
                SettingItemDef("sh-seek", SettingRowType.TOGGLE, "SHOW_SHORTS_SEEKBAR", "SHOW_SHORTS_SEEKBAR_DESC", "YouModShowShortsSeekbar"),
                SettingItemDef("sh-only", SettingRowType.TOGGLE, "SHORTS_ONLY", "SHORTS_ONLY_DESC", "YouModShortsOnly"),
                SettingItemDef("sh-h-ui", SettingRowType.HEADER, "INTERFACE"),
                SettingItemDef("sh-topbar", SettingRowType.TOGGLE, "HIDE_SHORTS_TOPBAR", "HIDE_SHORTS_TOPBAR_DESC", "YouModHideShortsTopbar"),
                SettingItemDef("sh-subbar", SettingRowType.TOGGLE, "HIDE_SHORTS_SUBBAR", "HIDE_SHORTS_SUBBAR_DESC", "YouModHideShortsSubbar"),
                SettingItemDef("sh-prod", SettingRowType.TOGGLE, "HIDE_SHORTS_PRODUCT", "HIDE_SHORTS_PRODUCT_DESC", "YouModHideShortsProducts"),
                SettingItemDef("sh-rec", SettingRowType.TOGGLE, "HIDE_SHORTS_RECBAR", "HIDE_SHORTS_RECBAR_DESC", "YouModHideShortsRecbar"),
                SettingItemDef("sh-rm-like", SettingRowType.TOGGLE, "REMOVE_SHORTS_LIKE_BUTTON", "REMOVE_SHORTS_LIKE_BUTTON_DESC", "YouModRemoveShortsLikeButton"),
                SettingItemDef("sh-rm-cmt", SettingRowType.TOGGLE, "REMOVE_SHORTS_COMMENT_BUTTON", "REMOVE_SHORTS_COMMENT_BUTTON_DESC", "YouModRemoveShortsCommentButton"),
                SettingItemDef("sh-rm-share", SettingRowType.TOGGLE, "REMOVE_SHORTS_SHARE_BUTTON", "REMOVE_SHORTS_SHARE_BUTTON_DESC", "YouModRemoveShortsShareButton"),
                SettingItemDef("sh-rm-remix", SettingRowType.TOGGLE, "REMOVE_SHORTS_REMIX_BUTTON", "REMOVE_SHORTS_REMIX_BUTTON_DESC", "YouModRemoveShortsRemixButton")
            )
        ),
        SettingSectionDef(
            id = "misc",
            titleKey = "MISCELLANEOUS",
            items = listOf(
                SettingItemDef("ms-hints", SettingRowType.TOGGLE, "DISABLE_HINTS", "DISABLE_HINTS_DESC", "YouModDisableHints", defaultBool = true),
                SettingItemDef("ms-upg", SettingRowType.TOGGLE, "BLOCK_UPGRADE_DIALOGS", "BLOCK_UPGRADE_DIALOGS_DESC", "YouModBlockUpgradeDialogs"),
                SettingItemDef("ms-ayt", SettingRowType.TOGGLE, "ARE_YOU_THERE_DIALOG", "ARE_YOU_THERE_DIALOG_DESC", "YouModHideAreYouThereDialog"),
                SettingItemDef("ms-snack", SettingRowType.TOGGLE, "DISABLES_SNACK_BAR", "DISABLES_SNACK_BAR_DESC", "YouModDisablesSnackBar"),
                SettingItemDef("ms-rtl", SettingRowType.TOGGLE, "DISABLES_RTL", "DISABLES_RTL_DESC", "YouModDisablesRTL"),
                SettingItemDef("ms-auto-link", SettingRowType.TOGGLE, "AUTO_OPEN_LINK", "AUTO_OPEN_LINK_DESC", "YouModAutoOpenLink"),
                SettingItemDef("ms-h-cache", SettingRowType.HEADER, "CACHE"),
                SettingItemDef("ms-auto-cache", SettingRowType.TOGGLE, "AUTO_CLEARCACHE", "AUTO_CLEARCACHE_DESC", "YouModAutoClearCache", defaultBool = true)
            )
        )
    )

    fun createDefaults(): NtubePrefsState {
        val bools = mutableMapOf(
            "YouModEnablesOLEDTheme" to true,
            "YouModAutoClearCache" to true,
            "YouModDisableHints" to true,
            "YouModSBEnabled" to true,
            "YouModSBShowButton" to true,
            "YouModSBShowNotifications" to true,
            "YouModSBSegmentsInPlayer" to true,
            "YouModSBSegmentsInFeed" to true,
            "YouModSBSegmentsInMiniPlayer" to true,
            "YouModSBAudioNotification" to false,
            "YouModSBShowDuration" to false,
            "YouModHideTabIndicators" to false,
            "YouModHideTabLabels" to false
        )
        val ints = mutableMapOf(
            "YouModYTLogoIndex" to 1,
            "YouModDefaultStartupTab" to 0,
            "YouModUseFrostedTabBar" to 0
        )
        val floats = mutableMapOf(
            "YouModRewindSeconds" to 10f,
            "YouModForwardSeconds" to 10f,
            "YouModSBSkipAlertDuration" to 4f,
            "YouModSBUnskipAlertDuration" to 4f,
            "YouModSBMinDuration" to 0f
        )
        val strings = mutableMapOf<String, String>()

        SB_CATEGORIES.forEach { cat ->
            ints["YouModSBAction_${cat.id}"] = cat.defaultAction
            strings["YouModSBColor_${cat.id}"] = cat.defaultColor
        }

        return NtubePrefsState(
            boolPrefs = bools,
            intPrefs = ints,
            floatPrefs = floats,
            stringPrefs = strings,
            tabOrder = ALL_TABS.mapIndexed { idx, t -> TabEntry(t.id, idx < 5) },
            overlayButtonOrder = ALL_OVERLAY_BUTTONS.map { OverlayButtonEntry(it.id, true) }
        )
    }

    fun evaluateVisibility(conditions: List<VisibilityCondition>, state: NtubePrefsState): Boolean {
        if (conditions.isEmpty()) return true
        return conditions.all { cond ->
            when (cond.op) {
                VisibilityOp.BOOL_EQUALS -> state.getBool(cond.key ?: "", false) == cond.boolValue
                VisibilityOp.INT_EQUALS -> state.getInt(cond.key ?: "", 0) == cond.intValue
                VisibilityOp.INT_GREATER_THAN -> state.getInt(cond.key ?: "", 0) > cond.intValue
                VisibilityOp.ANY_BOOL_TRUE -> cond.keys.any { state.getBool(it, false) }
            }
        }
    }

    fun actionLocKey(action: Int): String = when (action) {
        1 -> "SB_ACTION_AUTO_SKIP"
        2 -> "SB_ACTION_ASK"
        3 -> "SB_ACTION_DISPLAY"
        4 -> "SB_ACTION_SKIP_TO"
        else -> "SB_ACTION_DISABLE"
    }
}
