import {
  OverlayButtonEntry,
  PrefsMap,
  SettingItemDef,
  SettingSectionDef,
  TabEntry,
  VisibilityCondition,
} from '../types/youmod';
import { SYSTEM_LANGUAGE_OPTIONS } from '../utils/i18n';

export interface TabMeta {
  id: string;
  labelKey: string;
  iconAsset?: string; // relative to /assets/icons/
  selectedIconAsset?: string;
}

export const ALL_TABS: TabMeta[] = [
  { id: 'home', labelKey: 'HOME_TAB' },
  { id: 'shorts', labelKey: 'SHORTS_TAB' },
  { id: 'create', labelKey: 'CREATE_TAB' },
  { id: 'subscriptions', labelKey: 'SUBSCRIPTIONS_TAB' },
  { id: 'library', labelKey: 'LIBRARY_TAB' },
  { id: 'history', labelKey: 'HISTORY_TAB', iconAsset: 'history@3x.png', selectedIconAsset: 'history_selected@3x.png' },
  { id: 'gaming', labelKey: 'GAMING_TAB', iconAsset: 'gaming@3x.png', selectedIconAsset: 'gaming_selected@3x.png' },
  { id: 'sports', labelKey: 'SPORTS_TAB', iconAsset: 'sports@3x.png', selectedIconAsset: 'sports_selected@3x.png' },
  { id: 'notifications', labelKey: 'NOTI_TAB', iconAsset: 'noti@3x.png', selectedIconAsset: 'noti_selected@3x.png' },
  { id: 'news', labelKey: 'NEWS_TAB', iconAsset: 'news@3x.png', selectedIconAsset: 'news_selected@3x.png' },
  { id: 'music', labelKey: 'MUSIC_TAB', iconAsset: 'music@3x.png', selectedIconAsset: 'music_selected@3x.png' },
  { id: 'watchlater', labelKey: 'WATCH_LATER_TAB', iconAsset: 'watchlater@3x.png', selectedIconAsset: 'watchlater_selected@3x.png' },
  { id: 'playlist', labelKey: 'PLAYLIST_TAB', iconAsset: 'playlist@3x.png', selectedIconAsset: 'playlist_selected@3x.png' },
  { id: 'like', labelKey: 'LIKE_TAB', iconAsset: 'like@3x.png', selectedIconAsset: 'like_selected@3x.png' },
  { id: 'live', labelKey: 'LIVE_TAB', iconAsset: 'live@3x.png', selectedIconAsset: 'live_selected@3x.png' },
  { id: 'post', labelKey: 'POST_TAB', iconAsset: 'post@3x.png', selectedIconAsset: 'post_selected@3x.png' },
  { id: 'video', labelKey: 'VIDEO_TAB', iconAsset: 'video@3x.png', selectedIconAsset: 'video_selected@3x.png' },
  { id: 'movie', labelKey: 'MOVIE_TAB', iconAsset: 'movie@3x.png', selectedIconAsset: 'movie_selected@3x.png' },
  { id: 'course', labelKey: 'COURSE_TAB', iconAsset: 'course@3x.png', selectedIconAsset: 'course_selected@3x.png' },
  { id: 'minigame', labelKey: 'MINIGAME_TAB', iconAsset: 'minigame@3x.png', selectedIconAsset: 'minigame_selected@3x.png' },
  { id: 'fashion', labelKey: 'FASHION_TAB', iconAsset: 'fashion@3x.png', selectedIconAsset: 'fashion_selected@3x.png' },
  { id: 'learning', labelKey: 'LEARNING_TAB', iconAsset: 'learning@3x.png', selectedIconAsset: 'learning_selected@3x.png' },
];

export interface OverlayButtonMeta {
  id: string;
  labelKey: string;
}

export const ALL_OVERLAY_BUTTONS: OverlayButtonMeta[] = [
  { id: 'sponsorblock.toggle', labelKey: 'SPONSORBLOCK_BUTTON' },
  { id: 'download.video', labelKey: 'DOWNLOAD_BUTTON' },
  { id: 'mute.video', labelKey: 'MUTE_BUTTON' },
  { id: 'speed.video', labelKey: 'SPEED_BUTTON' },
  { id: 'quality.video', labelKey: 'QUALITY_BUTTON' },
  { id: 'share.video', labelKey: 'SHARE_BUTTON' },
  { id: 'loop.video', labelKey: 'LOOP_BUTTON' },
  { id: 'caption.video', labelKey: 'CAPTION_BUTTON' },
];

export interface SBCategoryMeta {
  id: string;
  defaultAction: 0 | 1 | 2 | 3 | 4;
  defaultColor: string;
  isHighlight?: boolean;
}

export const SB_CATEGORIES: SBCategoryMeta[] = [
  { id: 'sponsor', defaultAction: 1, defaultColor: '#00D400' },
  { id: 'intro', defaultAction: 0, defaultColor: '#00FFFF' },
  { id: 'outro', defaultAction: 0, defaultColor: '#0202ED' },
  { id: 'interaction', defaultAction: 0, defaultColor: '#FF00F7' },
  { id: 'selfpromo', defaultAction: 0, defaultColor: '#FFFF00' },
  { id: 'music_offtopic', defaultAction: 0, defaultColor: '#FF9900' },
  { id: 'preview', defaultAction: 0, defaultColor: '#0084D6' },
  { id: 'hook', defaultAction: 0, defaultColor: '#395699' },
  { id: 'poi_highlight', defaultAction: 0, defaultColor: '#FF006A', isHighlight: true },
  { id: 'filler', defaultAction: 0, defaultColor: '#7300FF' },
];

export const SB_TOGGLE_ROWS: { key: string; titleKey: string; descKey: string }[] = [
  { key: 'YouModSBEnabled', titleKey: 'SB_ENABLE', descKey: 'SB_ENABLE_DESC' },
  { key: 'YouModSBShowButton', titleKey: 'SB_SHOW_BUTTON', descKey: 'SB_SHOW_BUTTON_DESC' },
  { key: 'YouModSBShowNotifications', titleKey: 'SB_SHOW_NOTIFICATIONS', descKey: 'SB_SHOW_NOTIFICATIONS_DESC' },
  { key: 'YouModSBSegmentsInPlayer', titleKey: 'SB_SEGMENTS_IN_PLAYER', descKey: 'SB_SEGMENTS_IN_PLAYER_DESC' },
  { key: 'YouModSBSegmentsInFeed', titleKey: 'SB_SEGMENTS_IN_FEED', descKey: 'SB_SEGMENTS_IN_FEED_DESC' },
  { key: 'YouModSBSegmentsInMiniPlayer', titleKey: 'SB_SEGMENTS_IN_MINIPLAYER', descKey: 'SB_SEGMENTS_IN_MINIPLAYER_DESC' },
  { key: 'YouModSBAudioNotification', titleKey: 'SB_HAPTIC_FEEDBACK', descKey: 'SB_HAPTIC_FEEDBACK_DESC' },
  { key: 'YouModSBShowDuration', titleKey: 'SB_SHOW_DURATION', descKey: 'SB_SHOW_DURATION_DESC' },
];

export const SB_SLIDER_ROWS: {
  key: string;
  titleKey: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
}[] = [
  { key: 'YouModSBSkipAlertDuration', titleKey: 'SB_SKIP_ALERT_DURATION', min: 2, max: 20, step: 1, defaultValue: 4 },
  { key: 'YouModSBUnskipAlertDuration', titleKey: 'SB_UNSKIP_ALERT_DURATION', min: 2, max: 20, step: 1, defaultValue: 4 },
  { key: 'YouModSBMinDuration', titleKey: 'SB_MIN_DURATION_SLIDER', min: 0, max: 60, step: 1, defaultValue: 0 },
];

const QUALITY_OPTIONS = [
  { labelKey: 'DEFAULT' },
  { labelKey: 'BEST' },
  { rawLabel: '2160p' },
  { rawLabel: '1440p' },
  { rawLabel: '1080p' },
  { rawLabel: '720p' },
  { rawLabel: '480p' },
  { rawLabel: '360p' },
  { rawLabel: '240p' },
  { rawLabel: '144p' },
];

const SPEED_OPTIONS_HOLD = [
  { labelKey: 'DEFAULT' },
  { rawLabel: '0.25x' },
  { rawLabel: '0.5x' },
  { rawLabel: '0.75x' },
  { rawLabel: '1x' },
  { rawLabel: '1.25x' },
  { rawLabel: '1.5x' },
  { rawLabel: '1.75x' },
  { rawLabel: '2x' },
  { rawLabel: '3x' },
  { rawLabel: '4x' },
  { rawLabel: '5x' },
];

const SPEED_OPTIONS_DEFAULT = [
  { labelKey: 'DISABLED' },
  ...SPEED_OPTIONS_HOLD.slice(1),
];

const LANG_OPTIONS = SYSTEM_LANGUAGE_OPTIONS.map((l) => ({ rawLabel: l.label }));

export const SETTINGS_SECTIONS: SettingSectionDef[] = [
  {
    id: 'downloading',
    titleKey: 'DOWNLOADING',
    iconName: 'Download',
    items: [
      { id: 'dl-mgr', type: 'toggle', titleKey: 'DOWNLOAD_MANAGER', subtitleKey: 'DOWNLOAD_MANAGER_DESC', key: 'YouModDownloadManager' },
      { id: 'dl-shorts', type: 'toggle', titleKey: 'ADD_SHORTS_DOWNLOAD', subtitleKey: 'ADD_SHORTS_DOWNLOAD_DESC', key: 'YouModAddDownloadToShorts' },
      {
        id: 'dl-post-action',
        type: 'textSegment',
        titleKey: 'POST_DOWNLOAD_ACTION',
        key: 'YouModPostDownloadAction',
        defaultValue: 0,
        options: [
          { labelKey: 'POST_ACTION_SAVE_PHOTOS' },
          { labelKey: 'POST_ACTION_SHARE' },
          { labelKey: 'POST_ACTION_ASK' },
        ],
        conditions: [{ op: 'anyBoolTrue', keys: ['YouModDownloadManager', 'YouModAddDownloadToShorts', 'YouModDownloadComment', 'YouModDownloadPost'] }],
      },
      {
        id: 'dl-method',
        type: 'picker',
        titleKey: 'DOWNLOAD_METHOD',
        subtitleKey: 'DOWNLOAD_METHOD_DESC',
        key: 'YouModDownloadMethod',
        defaultValue: 2,
        options: [
          { labelKey: 'METHOD_DIRECT' },
          { labelKey: 'METHOD_SERVER' },
          { labelKey: 'METHOD_ONDEVICE' },
        ],
        conditions: [{ op: 'anyBoolTrue', keys: ['YouModDownloadManager', 'YouModAddDownloadToShorts'] }],
      },
      {
        id: 'dl-audio-prefer',
        type: 'textSegment',
        titleKey: 'AUDIO_TRACK',
        key: 'YouModAudioPreferIndex',
        defaultValue: 0,
        options: [
          { labelKey: 'SHOW_OPTIONS' },
          { labelKey: 'ORIGINAL' },
          { labelKey: 'ENGLISH' },
        ],
        conditions: [
          { op: 'intEquals', key: 'YouModDownloadMethod', value: 0 },
          { op: 'anyBoolTrue', keys: ['YouModDownloadManager', 'YouModAddDownloadToShorts'] },
        ],
      },
      {
        id: 'dl-server',
        type: 'picker',
        titleKey: 'DOWNLOAD_SERVER',
        subtitleKey: 'CHOOSE_DOWNLOAD_SERVER',
        key: 'YouModDownloadServerIndex',
        defaultValue: 0,
        options: [
          { labelKey: 'SERVER_EUROPRE1' },
          { labelKey: 'SERVER_ASIA1' },
        ],
        conditions: [
          { op: 'intEquals', key: 'YouModDownloadMethod', value: 1 },
          { op: 'anyBoolTrue', keys: ['YouModDownloadManager', 'YouModAddDownloadToShorts'] },
        ],
      },
      { id: 'dl-comment', type: 'toggle', titleKey: 'DOWNLOAD_COMMENT', subtitleKey: 'DOWNLOAD_COMMENT_DESC', key: 'YouModDownloadComment' },
      { id: 'dl-post', type: 'toggle', titleKey: 'DOWNLOAD_POST', subtitleKey: 'DOWNLOAD_POST_DESC', key: 'YouModDownloadPost' },
    ],
  },
  {
    id: 'appearance',
    titleKey: 'APPEARANCE',
    iconName: 'Palette',
    items: [
      { id: 'ap-oled', type: 'toggle', titleKey: 'OLED_THEME', subtitleKey: 'OLED_THEME_DESC', key: 'YouModEnablesOLEDTheme' },
      { id: 'ap-oled-kb', type: 'toggle', titleKey: 'OLED_KEYBOARD', subtitleKey: 'OLED_KEYBOARD_DESC', key: 'YouModEnablesOLEDKeyboard' },
    ],
  },
  {
    id: 'navbar',
    titleKey: 'NAVBAR',
    iconName: 'PanelTop',
    items: [
      { id: 'nb-sticky', type: 'toggle', titleKey: 'STICKY_NAVBAR', subtitleKey: 'STICKY_NAVBAR_DESC', key: 'YouModStickyNavBar' },
      { id: 'nb-noti', type: 'toggle', titleKey: 'HIDE_NOTIFICATION_BUTTON', subtitleKey: 'HIDE_NOTIFICATION_BUTTON_DESC', key: 'YouModHideNotificationButton' },
      { id: 'nb-search', type: 'toggle', titleKey: 'HIDE_SEARCH_BUTTON', subtitleKey: 'HIDE_SEARCH_BUTTON_DESC', key: 'YouModHideSearchButton' },
      { id: 'nb-voice', type: 'toggle', titleKey: 'HIDE_VOICE_SEARCH_BUTTON', subtitleKey: 'HIDE_VOICE_SEARCH_BUTTON_DESC', key: 'YouModHideVoiceSearchButton' },
      { id: 'nb-cast', type: 'toggle', titleKey: 'HIDE_CAST_BUTTON_NAVBAR', subtitleKey: 'HIDE_CAST_BUTTON_NAVBAR_DESC', key: 'YouModHideCastButtonNavigationBar' },
      {
        id: 'nb-logo',
        type: 'picker',
        titleKey: 'NAVIGATION_ICON',
        subtitleKey: 'NAVIGATION_ICON_DESC',
        key: 'YouModYTLogoIndex',
        defaultValue: 1,
        options: [
          { labelKey: 'DEFAULT' },
          { labelKey: 'PREMIUM' },
          { labelKey: 'YOUTUBE' },
          { labelKey: 'REMOVE_YTLOGO' },
        ],
      },
    ],
  },
  {
    id: 'feed',
    titleKey: 'FEED',
    iconName: 'LayoutList',
    items: [
      { id: 'fd-subbar', type: 'toggle', titleKey: 'HIDE_SUBBAR', subtitleKey: 'HIDE_SUBBAR_DESC', key: 'YouModHideSubbar' },
      { id: 'fd-hori', type: 'toggle', titleKey: 'HIDE_HORI_SHELF', subtitleKey: 'HIDE_HORI_SHELF_DESC', key: 'YouModHideHoriShelf' },
      { id: 'fd-music', type: 'toggle', titleKey: 'HIDE_MUSIC_PLAYLISTS', subtitleKey: 'HIDE_MUSIC_PLAYLISTS_DESC', key: 'YouModHideGenMusicShelf' },
      { id: 'fd-surveys', type: 'toggle', titleKey: 'HIDE_SURVEYS', subtitleKey: 'HIDE_SURVEYS_DESC', key: 'YouModHideSurveys' },
      { id: 'fd-posts', type: 'toggle', titleKey: 'HIDE_FEED_POST', subtitleKey: 'HIDE_FEED_POST_DESC', key: 'YouModHideFeedPost' },
      { id: 'fd-playables', type: 'toggle', titleKey: 'HIDE_PLAYABLES', subtitleKey: 'HIDE_PLAYABLES_DESC', key: 'YouModHidePlayables' },
      { id: 'fd-shorts', type: 'toggle', titleKey: 'HIDE_SHORTS_SHELF', subtitleKey: 'HIDE_SHORTS_SHELF_DESC', key: 'YouModHideShortsShelf' },
      { id: 'fd-keep-shorts', type: 'toggle', titleKey: 'KEEP_SHORTS_SUBSCRIPT', subtitleKey: 'KEEP_SHORTS_SUBSCRIPT_DESC', key: 'YouModKeepShortsSubscript' },
      { id: 'fd-search-his', type: 'toggle', titleKey: 'HIDE_SEARCH_HISTORY', subtitleKey: 'HIDE_SEARCH_HISTORY_DESC', key: 'YouModHideSearchHistoryAndSuggestions' },
      { id: 'fd-comm-btn', type: 'toggle', titleKey: 'REMOVE_CHANNEL_COMMUNITY_BUTTON', subtitleKey: 'REMOVE_CHANNEL_COMMUNITY_BUTTON_DESC', key: 'YouModRemoveChannelCommunityButton' },
      { id: 'fd-sponsor-btn', type: 'toggle', titleKey: 'REMOVE_CHANNEL_SPONSOR_BUTTON', subtitleKey: 'REMOVE_CHANNEL_SPONSOR_BUTTON_DESC', key: 'YouModRemoveChannelSponsorAll' },
    ],
  },
  {
    id: 'player',
    titleKey: 'PLAYER',
    iconName: 'PlayCircle',
    items: [
      { id: 'pl-wifi-q', type: 'picker', titleKey: 'QUALITY_WIFI', subtitleKey: 'QUALITY_WIFI_DESC', key: 'YouModWifiQualityIndex', defaultValue: 0, options: QUALITY_OPTIONS },
      { id: 'pl-cell-q', type: 'picker', titleKey: 'QUALITY_CELLULAR', subtitleKey: 'QUALITY_CELLULAR_DESC', key: 'YouModCellQualityIndex', defaultValue: 0, options: QUALITY_OPTIONS },
      { id: 'pl-lp-q', type: 'picker', titleKey: 'QUALITY_LOW_POWER', subtitleKey: 'QUALITY_LOW_POWER_DESC', key: 'YouModLowPowerQualityIndex', defaultValue: 0, options: QUALITY_OPTIONS },
      {
        id: 'pl-audio',
        type: 'textSegment',
        titleKey: 'AUDIO_TRACK',
        key: 'YouModAudioTrackSegment',
        defaultValue: 0,
        options: [{ labelKey: 'DEFAULT' }, { labelKey: 'ORIGINAL' }, { labelKey: 'SELECT_MANUALLY' }],
      },
      {
        id: 'pl-audio-lang',
        type: 'picker',
        titleKey: 'AUDIO_TRACK_SELECT',
        subtitleKey: 'AUDIO_TRACK_SELECT_DESC',
        key: 'YouModAudioTrackLangIndex',
        defaultValue: 0,
        options: LANG_OPTIONS,
        conditions: [{ op: 'intEquals', key: 'YouModAudioTrackSegment', value: 2 }],
      },
      {
        id: 'pl-no-dub',
        type: 'toggle',
        titleKey: 'NO_AUTO_DUBBED',
        subtitleKey: 'NO_AUTO_DUBBED_DESC',
        key: 'YouModNoDubbedAudioTrack',
        conditions: [{ op: 'intEquals', key: 'YouModAudioTrackSegment', value: 2 }],
      },
      {
        id: 'pl-caption',
        type: 'textSegment',
        titleKey: 'CAPTION_TRACK',
        key: 'YouModCaptionTrack',
        defaultValue: 0,
        options: [{ labelKey: 'DEFAULT' }, { labelKey: 'DISABLED' }, { labelKey: 'SELECT_MANUALLY' }],
      },
      {
        id: 'pl-caption-lang',
        type: 'picker',
        titleKey: 'CAPTION_TRACK_SELECT',
        subtitleKey: 'CAPTION_TRACK_SELECT_DESC',
        key: 'YouModCaptionTrackLangIndex',
        defaultValue: 0,
        options: LANG_OPTIONS,
        conditions: [{ op: 'intEquals', key: 'YouModCaptionTrack', value: 2 }],
      },
      {
        id: 'pl-dis-cap',
        type: 'toggle',
        titleKey: 'DISABLES_CAPTION_TRACK',
        subtitleKey: 'DISABLES_CAPTION_TRACK_DESC',
        key: 'YouModDisablesCaptionTrack',
        conditions: [{ op: 'intEquals', key: 'YouModCaptionTrack', value: 2 }],
      },
      { id: 'pl-hold-spd', type: 'picker', titleKey: 'HOLD_TO_SPEED', subtitleKey: 'HOLD_TO_SPEED_DESC', key: 'YouModHoldToSpeedIndex', defaultValue: 0, options: SPEED_OPTIONS_HOLD },
      {
        id: 'pl-lock-spd',
        type: 'toggle',
        titleKey: 'LOCK_SPEED',
        subtitleKey: 'LOCK_SPEED_DESC',
        key: 'YouModLockSpeed',
        conditions: [{ op: 'intGreaterThan', key: 'YouModHoldToSpeedIndex', value: 0 }],
      },
      { id: 'pl-h-ui', type: 'header', titleKey: 'INTERFACE' },
      { id: 'pl-hide-autoplay', type: 'toggle', titleKey: 'HIDE_AUTOPLAY', subtitleKey: 'HIDE_AUTOPLAY_DESC', key: 'YouModHideAutoPlayToggle' },
      { id: 'pl-hide-full-title', type: 'toggle', titleKey: 'HIDE_FULL_VID_TITLE', subtitleKey: 'HIDE_FULL_VID_TITLE_DESC', key: 'YouModHideFullscreenVideoTitle' },
      { id: 'pl-hide-cap-btn', type: 'toggle', titleKey: 'HIDE_CAPTIONS_BUTTON', subtitleKey: 'HIDE_CAPTIONS_BUTTON_DESC', key: 'YouModHideCaptionsButton' },
      { id: 'pl-hide-cast', type: 'toggle', titleKey: 'HIDE_CAST_BUTTON_PLAYER', subtitleKey: 'HIDE_CAST_BUTTON_PLAYER_DESC', key: 'YouModHideCastButtonPlayer' },
      { id: 'pl-hide-prevnext', type: 'toggle', titleKey: 'HIDE_NEXT_AND_PREV_BUTTON', subtitleKey: 'HIDE_NEXT_AND_PREV_BUTTON_DESC', key: 'YouModHideNextAndPrevButtons' },
      {
        id: 'pl-rep-prevnext',
        type: 'toggle',
        titleKey: 'REPLACE_PREVNEXT_BUTTONS',
        subtitleKey: 'REPLACE_PREVNEXT_BUTTONS_DESC',
        key: 'YouModReplacePrevNextButtons',
        conditions: [{ op: 'boolEquals', key: 'YouModHideNextAndPrevButtons', value: false }],
      },
      { id: 'pl-rem-ambient', type: 'toggle', titleKey: 'REMOVE_AMBIANT', subtitleKey: 'REMOVE_AMBIANT_DESC', key: 'YouModRemoveAmbiantColors' },
      { id: 'pl-rem-dark', type: 'toggle', titleKey: 'REMOVE_DARK_OVERLAY', subtitleKey: 'REMOVE_DARK_OVERLAY_DESC', key: 'YouModRemoveDarkOverlay' },
      { id: 'pl-hide-end', type: 'toggle', titleKey: 'HIDE_END_SCREEN', subtitleKey: 'HIDE_END_SCREEN_DESC', key: 'YouModHideEndScreenCards' },
      { id: 'pl-hide-sug', type: 'toggle', titleKey: 'HIDE_SUGGESTED_VIDEO', subtitleKey: 'HIDE_SUGGESTED_VIDEO_DESC', key: 'YouModHideSuggestedVideoOnFinish' },
      { id: 'pl-hide-paid', type: 'toggle', titleKey: 'HIDE_PAID_OVERLAY', subtitleKey: 'HIDE_PAID_OVERLAY_DESC', key: 'YouModHidePaidPromoOverlay' },
      { id: 'pl-hide-wm', type: 'toggle', titleKey: 'HIDE_WATERMARK', subtitleKey: 'HIDE_WATERMARK_DESC', key: 'YouModHideWaterMark' },
      { id: 'pl-hide-full-act', type: 'toggle', titleKey: 'HIDE_FULLSCREEN_ACTIONS', subtitleKey: 'HIDE_FULLSCREEN_ACTIONS_DESC', key: 'YouModHideFullScreenAction' },
      { id: 'pl-force-seek', type: 'toggle', titleKey: 'FORCE_SEEKBAR', subtitleKey: 'FORCE_SEEKBAR_DESC', key: 'YouModAlwaysShowSeekbar' },
      { id: 'pl-dis-rem', type: 'toggle', titleKey: 'DISABLES_SHOW_REMAINING', subtitleKey: 'DISABLES_SHOW_REMAINING_DESC', key: 'YouModDisablesShowRemainingTime' },
      { id: 'pl-alw-rem', type: 'toggle', titleKey: 'ALWAYS_SHOW_REMAINING', subtitleKey: 'ALWAYS_SHOW_REMAINING_DESC', key: 'YouModAlwaysShowRemainingTime' },
      { id: 'pl-ext-rem', type: 'toggle', titleKey: 'SHOW_REMAINING_EXTRA', subtitleKey: 'SHOW_REMAINING_EXTRA_DESC', key: 'YouModShowExtraTimeRemaining' },
      {
        id: 'pl-24h',
        type: 'toggle',
        titleKey: 'USES_24_HOURS_TIME',
        subtitleKey: 'USES_24_HOURS_TIME_DESC',
        key: 'YouModUses24HoursTime',
        conditions: [{ op: 'boolEquals', key: 'YouModShowExtraTimeRemaining', value: true }],
      },
      { id: 'pl-old-q', type: 'toggle', titleKey: 'OLD_QUALITY_PICKER', subtitleKey: 'OLD_QUALITY_PICKER_DESC', key: 'YouModUseOldQualityPicker' },
      { id: 'pl-ext-spd', type: 'toggle', titleKey: 'EXTRA_SPEED', subtitleKey: 'EXTRA_SPEED_DESC', key: 'YouModAddExtraSpeed' },
      { id: 'pl-port-full', type: 'toggle', titleKey: 'PORTRAIT_FULLSCREEN', subtitleKey: 'PORTRAIT_FULLSCREEN_DESC', key: 'YouModPortraitFullscreen' },
      { id: 'pl-hide-rel', type: 'toggle', titleKey: 'HIDE_RELATED_VIDEOS', subtitleKey: 'HIDE_RELATED_VIDEOS_DESC', key: 'YouModHideRelatedVideos' },
      { id: 'pl-hide-cmt', type: 'toggle', titleKey: 'HIDE_COMMENTS_SECTION', subtitleKey: 'HIDE_COMMENTS_SECTION_DESC', key: 'YouModHideCommentsSection' },
      { id: 'pl-hide-cmtp', type: 'toggle', titleKey: 'HIDE_COMMENTS_PREVIEW', subtitleKey: 'HIDE_COMMENTS_PREVIEW_DESC', key: 'YouModHideCommentsPreview' },
      {
        id: 'pl-drc',
        type: 'picker',
        titleKey: 'DRC_AUDIO_OPTIONS',
        subtitleKey: 'DRC_AUDIO_OPTIONS_DESC',
        key: 'YouModAutoDRCAudioIndex',
        defaultValue: 0,
        options: [{ labelKey: 'DEFAULT' }, { labelKey: 'ENABLED' }, { labelKey: 'DISABLED' }],
      },
      { id: 'pl-rm-like', type: 'toggle', titleKey: 'REMOVE_VIDEO_LIKE_BUTTON', subtitleKey: 'REMOVE_VIDEO_LIKE_BUTTON_DESC', key: 'YouModRemoveVideoLikeButton' },
      { id: 'pl-rm-dis', type: 'toggle', titleKey: 'REMOVE_VIDEO_DISLIKE_BUTTON', subtitleKey: 'REMOVE_VIDEO_DISLIKE_BUTTON_DESC', key: 'YouModRemoveVideoDislikeButton' },
      { id: 'pl-rm-share', type: 'toggle', titleKey: 'REMOVE_VIDEO_SHARE_BUTTON', subtitleKey: 'REMOVE_VIDEO_SHARE_BUTTON_DESC', key: 'YouModRemoveVideoShareButton' },
      { id: 'pl-rm-save', type: 'toggle', titleKey: 'REMOVE_VIDEO_SAVE_BUTTON', subtitleKey: 'REMOVE_VIDEO_SAVE_BUTTON_DESC', key: 'YouModRemoveVideoSaveButton' },
      { id: 'pl-rm-dl', type: 'toggle', titleKey: 'REMOVE_VIDEO_DOWNLOAD_BUTTON', subtitleKey: 'REMOVE_VIDEO_DOWNLOAD_BUTTON_DESC', key: 'YouModRemoveVideoDownloadButton' },
      { id: 'pl-rm-clip', type: 'toggle', titleKey: 'REMOVE_VIDEO_CLIP_BUTTON', subtitleKey: 'REMOVE_VIDEO_CLIP_BUTTON_DESC', key: 'YouModRemoveVideoClipButton' },
      { id: 'pl-rm-remix', type: 'toggle', titleKey: 'REMOVE_VIDEO_REMIX_BUTTON', subtitleKey: 'REMOVE_VIDEO_REMIX_BUTTON_DESC', key: 'YouModRemoveVideoRemixButton' },
      { id: 'pl-rm-chat', type: 'toggle', titleKey: 'REMOVE_VIDEO_LIVE_CHAT_BUTTON', subtitleKey: 'REMOVE_VIDEO_LIVE_CHAT_BUTTON_DESC', key: 'YouModRemoveVideoLiveChatButton' },
      { id: 'pl-h-cc', type: 'header', titleKey: 'CONTROL_CENTER' },
      { id: 'pl-skip-b', type: 'toggle', titleKey: 'SKIP_BACKWARD', subtitleKey: 'SKIP_BACKWARD_DESC', key: 'YouModSkipBackwardEnabled' },
      {
        id: 'pl-rew-s',
        type: 'slider',
        titleKey: 'REWIND_SECONDS',
        key: 'YouModRewindSeconds',
        min: 5,
        max: 60,
        step: 5,
        defaultValue: 10,
        unitSuffix: 's',
        conditions: [{ op: 'boolEquals', key: 'YouModSkipBackwardEnabled', value: true }],
      },
      { id: 'pl-skip-f', type: 'toggle', titleKey: 'SKIP_FORWARD', subtitleKey: 'SKIP_FORWARD_DESC', key: 'YouModSkipForwardEnabled' },
      {
        id: 'pl-fwd-s',
        type: 'slider',
        titleKey: 'FORWARD_SECONDS',
        key: 'YouModForwardSeconds',
        min: 5,
        max: 60,
        step: 5,
        defaultValue: 10,
        unitSuffix: 's',
        conditions: [{ op: 'boolEquals', key: 'YouModSkipForwardEnabled', value: true }],
      },
      { id: 'pl-h-act', type: 'header', titleKey: 'PLAYER_ACTIONS' },
      { id: 'pl-def-spd', type: 'picker', titleKey: 'DEFAULT_SPEED', subtitleKey: 'DEFAULT_SPEED_DESC', key: 'YouModAutoSpeedIndex', defaultValue: 0, options: SPEED_OPTIONS_DEFAULT },
      { id: 'pl-force-mp', type: 'toggle', titleKey: 'FORCE_MINIPLAYER', subtitleKey: 'FORCE_MINIPLAYER_DESC', key: 'YouModForceMiniPlayer' },
      { id: 'pl-skip-cw', type: 'toggle', titleKey: 'HIDE_CONTENT_WARNING', subtitleKey: 'HIDE_CONTENT_WARNING_DESC', key: 'YouModHideContentWarning' },
      { id: 'pl-stop-ap', type: 'toggle', titleKey: 'STOP_AUTOPLAY_VIDEO', subtitleKey: 'STOP_AUTOPLAY_VIDEO_DESC', key: 'YouModStopAutoplayVideo' },
      { id: 'pl-auto-fs', type: 'toggle', titleKey: 'AUTO_FULLSCREEN', subtitleKey: 'AUTO_FULLSCREEN_DESC', key: 'YouModAutoFullScreen' },
      { id: 'pl-auto-efs', type: 'toggle', titleKey: 'AUTO_EXIT_FULLSCREEN', subtitleKey: 'AUTO_EXIT_FULLSCREEN_DESC', key: 'YouModAutoExitFullScreen' },
      { id: 'pl-auto-fm', type: 'toggle', titleKey: 'AUTO_FEED_MUTE', subtitleKey: 'AUTO_FEED_MUTE_DESC', key: 'YouModAutoFeedMute' },
      { id: 'pl-h-gest', type: 'header', titleKey: 'GESTURE_HEADER' },
      { id: 'pl-gest', type: 'toggle', titleKey: 'GESTURES', subtitleKey: 'GESTURES_DESC', key: 'YouModEnableGesturesControls' },
      {
        id: 'pl-gest-area',
        type: 'picker',
        titleKey: 'GESTURE_AREA',
        subtitleKey: 'GESTURE_AREA_DESC',
        key: 'YouModGestureActivationArea',
        defaultValue: 1,
        options: ['10%', '15%', '20%', '25%', '30%', '35%', '40%', '45%', '50%'].map((r) => ({ rawLabel: r })),
        conditions: [{ op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true }],
      },
      {
        id: 'pl-gest-l',
        type: 'picker',
        titleKey: 'LEFT_SIDE_GESTURE',
        key: 'YouModLeftSideGesture',
        defaultValue: 1,
        options: [
          { labelKey: 'GESTURE_NONE' },
          { labelKey: 'GESTURE_BRIGHTNESS' },
          { labelKey: 'GESTURE_VOLUME' },
          { labelKey: 'GESTURE_SPEED' },
        ],
        conditions: [{ op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true }],
      },
      {
        id: 'pl-gest-r',
        type: 'picker',
        titleKey: 'RIGHT_SIDE_GESTURE',
        key: 'YouModRightSideGesture',
        defaultValue: 2,
        options: [
          { labelKey: 'GESTURE_NONE' },
          { labelKey: 'GESTURE_BRIGHTNESS' },
          { labelKey: 'GESTURE_VOLUME' },
          { labelKey: 'GESTURE_SPEED' },
        ],
        conditions: [{ op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true }],
      },
      {
        id: 'pl-gest-hud',
        type: 'toggle',
        titleKey: 'GESTURE_HUD',
        subtitleKey: 'GESTURE_HUD_DESC',
        key: 'YouModGestureHUD',
        conditions: [{ op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true }],
      },
      {
        id: 'pl-gest-huds',
        type: 'picker',
        titleKey: 'GESTURE_HUD_SIZE',
        subtitleKey: 'GESTURE_HUD_SIZE_DESC',
        key: 'YouModGestureHUDSize',
        defaultValue: 1,
        options: [
          { labelKey: 'SMALL' },
          { labelKey: 'NORMAL' },
          { labelKey: 'LARGE' },
          { labelKey: 'EXTRALARGE' },
          { labelKey: 'MAX' },
        ],
        conditions: [
          { op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true },
          { op: 'boolEquals', key: 'YouModGestureHUD', value: true },
        ],
      },
      {
        id: 'pl-gest-hudp',
        type: 'picker',
        titleKey: 'GESTURE_HUD_POSITION',
        subtitleKey: 'GESTURE_HUD_POSITION_DESC',
        key: 'YouModGestureHUDPosition',
        defaultValue: 0,
        options: [{ labelKey: 'TOP' }, { labelKey: 'MIDDLE' }, { labelKey: 'BOTTOM' }],
        conditions: [
          { op: 'boolEquals', key: 'YouModEnableGesturesControls', value: true },
          { op: 'boolEquals', key: 'YouModGestureHUD', value: true },
        ],
      },
      { id: 'pl-tap-seek', type: 'toggle', titleKey: 'TAP_TO_SEEK', subtitleKey: 'TAP_TO_SEEK_DESC', key: 'YouModTapToSeek' },
      { id: 'pl-seek-ov', type: 'toggle', titleKey: 'SEEK_ON_OVERLAY', subtitleKey: 'SEEK_ON_OVERLAY_DESC', key: 'YouModSeekOnOverlay' },
      { id: 'pl-p2f', type: 'toggle', titleKey: 'PAUSE_TWO_FINGERS', subtitleKey: 'PAUSE_TWO_FINGERS_DESC', key: 'YouModPauseTwoFingers' },
      { id: 'pl-pov', type: 'toggle', titleKey: 'PAUSE_ON_OVERLAY', subtitleKey: 'PAUSE_ON_OVERLAY_DESC', key: 'YouModPauseOnOverlay' },
      { id: 'pl-cpy-ts', type: 'toggle', titleKey: 'COPY_TIMESTAMP_ON_PAUSE', subtitleKey: 'COPY_TIMESTAMP_ON_PAUSE_DESC', key: 'YouModCopyWithTimestampOnPause' },
      { id: 'pl-dis-dt', type: 'toggle', titleKey: 'DISABLES_DOUBLE_TAP', subtitleKey: 'DISABLES_DOUBLE_TAP_DESC', key: 'YouModDisablesDoubleTap' },
      { id: 'pl-dis-lh', type: 'toggle', titleKey: 'DISABLES_LONG_HOLD', subtitleKey: 'DISABLES_LONG_HOLD_DESC', key: 'YouModDisablesLongHold' },
      { id: 'pl-dis-z', type: 'toggle', titleKey: 'DISABLES_ZOOM', subtitleKey: 'DISABLES_ZOOM_DESC', key: 'YouModDisablesFreeZoom' },
      { id: 'pl-dis-ch', type: 'toggle', titleKey: 'DISABLES_SNAP_TO_CHAPTER', subtitleKey: 'DISABLES_SNAP_TO_CHAPTER_DESC', key: 'YouModDontSnapToChapter' },
      { id: 'pl-dis-ep', type: 'toggle', titleKey: 'DISABLES_ENGAGE_PANEL', subtitleKey: 'DISABLES_ENGAGE_PANEL_DESC', key: 'YouModDisablesEngagementPanel' },
    ],
  },
  {
    id: 'shorts',
    titleKey: 'SHORTS',
    iconName: 'Flame',
    items: [
      {
        id: 'sh-action',
        type: 'textSegment',
        titleKey: 'SHORTS_ACTION',
        key: 'YouModMakeAShortsAction',
        defaultValue: 0,
        options: [
          { labelKey: 'LOOP' },
          { labelKey: 'SKIP_TO_NEXT_SHORTS' },
          { labelKey: 'PAUSE_SHORTS' },
        ],
      },
      { id: 'sh-qual', type: 'toggle', titleKey: 'ENABLES_SHORTS_QUALITY', subtitleKey: 'ENABLES_SHORTS_QUALITY_DESC', key: 'YouModEnablesShortsQuality' },
      { id: 'sh-seek', type: 'toggle', titleKey: 'SHOW_SHORTS_SEEKBAR', subtitleKey: 'SHOW_SHORTS_SEEKBAR_DESC', key: 'YouModShowShortsSeekbar' },
      { id: 'sh-only', type: 'toggle', titleKey: 'SHORTS_ONLY', subtitleKey: 'SHORTS_ONLY_DESC', key: 'YouModShortsOnly' },
      { id: 'sh-fs', type: 'toggle', titleKey: 'SHORTS_FULLSCREEN', subtitleKey: 'SHORTS_FULLSCREEN_DESC', key: 'YouModFullScreenShorts' },
      { id: 'sh-rm-live', type: 'toggle', titleKey: 'REMOVE_LIVE_SHORTS', subtitleKey: 'REMOVE_LIVE_SHORTS_DESC', key: 'YouModRemoveShortsLive' },
      { id: 'sh-rm-post', type: 'toggle', titleKey: 'REMOVE_POSTS_SHORTS', subtitleKey: 'REMOVE_POSTS_SHORTS_DESC', key: 'YouModRemoveShortsPosts' },
      { id: 'sh-h-ui', type: 'header', titleKey: 'INTERFACE' },
      { id: 'sh-topbar', type: 'toggle', titleKey: 'HIDE_SHORTS_TOPBAR', subtitleKey: 'HIDE_SHORTS_TOPBAR_DESC', key: 'YouModHideShortsTopbar' },
      { id: 'sh-subbar', type: 'toggle', titleKey: 'HIDE_SHORTS_SUBBAR', subtitleKey: 'HIDE_SHORTS_SUBBAR_DESC', key: 'YouModHideShortsSubbar' },
      { id: 'sh-prod', type: 'toggle', titleKey: 'HIDE_SHORTS_PRODUCT', subtitleKey: 'HIDE_SHORTS_PRODUCT_DESC', key: 'YouModHideShortsProducts' },
      { id: 'sh-rec', type: 'toggle', titleKey: 'HIDE_SHORTS_RECBAR', subtitleKey: 'HIDE_SHORTS_RECBAR_DESC', key: 'YouModHideShortsRecbar' },
      { id: 'sh-disc', type: 'toggle', titleKey: 'HIDE_SHORTS_DISCLOSURE', subtitleKey: 'HIDE_SHORTS_DISCLOSURE_DESC', key: 'YouModRemoveShortsDisclosure' },
      { id: 'sh-rm-like', type: 'toggle', titleKey: 'REMOVE_SHORTS_LIKE_BUTTON', subtitleKey: 'REMOVE_SHORTS_LIKE_BUTTON_DESC', key: 'YouModRemoveShortsLikeButton' },
      { id: 'sh-rm-cmt', type: 'toggle', titleKey: 'REMOVE_SHORTS_COMMENT_BUTTON', subtitleKey: 'REMOVE_SHORTS_COMMENT_BUTTON_DESC', key: 'YouModRemoveShortsCommentButton' },
      { id: 'sh-rm-share', type: 'toggle', titleKey: 'REMOVE_SHORTS_SHARE_BUTTON', subtitleKey: 'REMOVE_SHORTS_SHARE_BUTTON_DESC', key: 'YouModRemoveShortsShareButton' },
      { id: 'sh-rm-remix', type: 'toggle', titleKey: 'REMOVE_SHORTS_REMIX_BUTTON', subtitleKey: 'REMOVE_SHORTS_REMIX_BUTTON_DESC', key: 'YouModRemoveShortsRemixButton' },
      { id: 'sh-rm-snd', type: 'toggle', titleKey: 'REMOVE_SHORTS_SOUNDMETADATA_BUTTON', subtitleKey: 'REMOVE_SHORTS_SOUNDMETADATA_BUTTON_DESC', key: 'YouModRemoveShortsSoundMetadataButton' },
      { id: 'sh-rm-psub', type: 'toggle', titleKey: 'REMOVE_SHORTS_PAUSED_SUB_BUTTON', subtitleKey: 'REMOVE_SHORTS_PAUSED_SUB_BUTTON_DESC', key: 'YouModRemoveShortsPausedSubButton' },
      { id: 'sh-rm-plive', type: 'toggle', titleKey: 'REMOVE_SHORTS_PAUSED_LIVE_BUTTON', subtitleKey: 'REMOVE_SHORTS_PAUSED_LIVE_BUTTON_DESC', key: 'YouModRemoveShortsPausedLiveButton' },
      { id: 'sh-rm-plens', type: 'toggle', titleKey: 'REMOVE_SHORTS_PAUSED_LENS_BUTTON', subtitleKey: 'REMOVE_SHORTS_PAUSED_LENS_BUTTON_DESC', key: 'YouModRemoveShortsPausedLensButton' },
      { id: 'sh-rm-ptrend', type: 'toggle', titleKey: 'REMOVE_SHORTS_PAUSED_TRENDS_BUTTON', subtitleKey: 'REMOVE_SHORTS_PAUSED_TRENDS_BUTTON_DESC', key: 'YouModRemoveShortsPausedTrendsButton' },
    ],
  },
  {
    id: 'misc',
    titleKey: 'MISCELLANEOUS',
    iconName: 'SlidersHorizontal',
    items: [
      { id: 'ms-fix-pb', type: 'toggle', titleKey: 'FIX_PLAYBACK_ISSUES', subtitleKey: 'FIX_PLAYBACK_ISSUES_DESC', key: 'YouModFixPlaybackIssues' },
      { id: 'ms-bg', type: 'toggle', titleKey: 'BACKGROUND_PLAYBACK', subtitleKey: 'BACKGROUND_PLAYBACK_DESC', key: 'YouModEnablesBackgroundPlayback' },
      { id: 'ms-spip', type: 'toggle', titleKey: 'DISABLES_SHORTS_PIP', subtitleKey: 'DISABLES_SHORTS_PIP_DESC', key: 'YouModTrytoDisablesShortsPiP' },
      { id: 'ms-hints', type: 'toggle', titleKey: 'DISABLE_HINTS', subtitleKey: 'DISABLE_HINTS_DESC', key: 'YouModDisableHints' },
      { id: 'ms-upg', type: 'toggle', titleKey: 'BLOCK_UPGRADE_DIALOGS', subtitleKey: 'BLOCK_UPGRADE_DIALOGS_DESC', key: 'YouModBlockUpgradeDialogs' },
      { id: 'ms-ayt', type: 'toggle', titleKey: 'ARE_YOU_THERE_DIALOG', subtitleKey: 'ARE_YOU_THERE_DIALOG_DESC', key: 'YouModHideAreYouThereDialog' },
      { id: 'ms-slow-mp', type: 'toggle', titleKey: 'FIXES_SLOW_MINIPLAYER', subtitleKey: 'FIXES_SLOW_MINIPLAYER_DESC', key: 'YouModFixesSlowMiniPlayer' },
      { id: 'ms-old-mp', type: 'toggle', titleKey: 'DISABLES_NEW_MINIPLAYER', subtitleKey: 'DISABLES_NEW_MINIPLAYER_DESC', key: 'YouModDisablesNewMiniPlayer' },
      { id: 'ms-snack', type: 'toggle', titleKey: 'DISABLES_SNACK_BAR', subtitleKey: 'DISABLES_SNACK_BAR_DESC', key: 'YouModDisablesSnackBar' },
      { id: 'ms-start-ani', type: 'toggle', titleKey: 'HIDE_STARTUP_ANIMATIONS', subtitleKey: 'HIDE_STARTUP_ANIMATIONS_DESC', key: 'YouModHideStartupAnimations' },
      { id: 'ms-votes', type: 'toggle', titleKey: 'HIDE_LIKE_DISLIKE_VOTES', subtitleKey: 'HIDE_LIKE_DISLIKE_VOTES_DESC', key: 'YouModHideLikeDislikeVotes' },
      { id: 'ms-commu', type: 'toggle', titleKey: 'HIDE_COMMU_GUIDE', subtitleKey: 'HIDE_COMMU_GUIDE_DESC', key: 'YouModHideCommuGuide' },
      { id: 'ms-engsub', type: 'toggle', titleKey: 'HIDE_ENGAGEMENT_SUBBAR', subtitleKey: 'HIDE_ENGAGEMENT_SUBBAR_DESC', key: 'YouModHideEngagementSubbar' },
      { id: 'ms-fkb', type: 'toggle', titleKey: 'FLOATING_KEYBOARD', subtitleKey: 'FLOATING_KEYBOARD_DESC', key: 'YouModFloatingKeyboard' },
      { id: 'ms-rtl', type: 'toggle', titleKey: 'DISABLES_RTL', subtitleKey: 'DISABLES_RTL_DESC', key: 'YouModDisablesRTL' },
      {
        id: 'ms-dev-ui',
        type: 'textSegment',
        titleKey: 'DEVICE_UI',
        key: 'YouModDeviceUIIndex',
        defaultValue: 0,
        options: [{ labelKey: 'DEFAULT' }, { rawLabel: 'iPad' }, { rawLabel: 'iPhone' }],
      },
      { id: 'ms-auto-link', type: 'toggle', titleKey: 'AUTO_OPEN_LINK', subtitleKey: 'AUTO_OPEN_LINK_DESC', key: 'YouModAutoOpenLink' },
      { id: 'ms-h-fly', type: 'header', titleKey: 'FLYOUT_MENU' },
      { id: 'ms-fm-next', type: 'toggle', titleKey: 'REMOVE_PLAY_IN_NEXT_QUEUE_OPTION', subtitleKey: 'REMOVE_PLAY_IN_NEXT_QUEUE_OPTION_DESC', key: 'YouModRemovePlayInNextQueueOption' },
      { id: 'ms-fm-last', type: 'toggle', titleKey: 'REMOVE_PLAY_IN_LAST_QUEUE_OPTION', subtitleKey: 'REMOVE_PLAY_IN_LAST_QUEUE_OPTION_DESC', key: 'YouModRemoveAddToLastQueueOption' },
      { id: 'ms-fm-dl', type: 'toggle', titleKey: 'REMOVE_DOWNLOAD_OPTION', subtitleKey: 'REMOVE_DOWNLOAD_OPTION_DESC', key: 'YouModRemoveDownloadOption' },
      { id: 'ms-fm-wl', type: 'toggle', titleKey: 'REMOVE_WATCH_LATER_OPTION', subtitleKey: 'REMOVE_WATCH_LATER_OPTION_DESC', key: 'YouModRemoveWatchLaterOption' },
      { id: 'ms-fm-save', type: 'toggle', titleKey: 'REMOVE_SAVE_OPTION', subtitleKey: 'REMOVE_SAVE_OPTION_DESC', key: 'YouModRemoveSaveOption' },
      { id: 'ms-fm-rfp', type: 'toggle', titleKey: 'REMOVE_REMOVE_FROM_PLAYLIST_OPTION', subtitleKey: 'REMOVE_REMOVE_FROM_PLAYLIST_OPTION_DESC', key: 'YouModRemoveRemoveFromPlaylistOption' },
      { id: 'ms-fm-share', type: 'toggle', titleKey: 'REMOVE_SHARE_OPTION', subtitleKey: 'REMOVE_SHARE_OPTION_DESC', key: 'YouModRemoveShareOption' },
      { id: 'ms-fm-ni', type: 'toggle', titleKey: 'REMOVE_NOT_INTERESTED_OPTION', subtitleKey: 'REMOVE_NOT_INTERESTED_OPTION_DESC', key: 'YouModRemoveNotInterestedOption' },
      { id: 'ms-fm-drc', type: 'toggle', titleKey: 'REMOVE_DONT_RECOMMEND_OPTION', subtitleKey: 'REMOVE_DONT_RECOMMEND_OPTION_DESC', key: 'YouModRemoveDontRecommendOption' },
      { id: 'ms-fm-info', type: 'toggle', titleKey: 'REMOVE_INFO_OPTION', subtitleKey: 'REMOVE_INFO_OPTION_DESC', key: 'YouModRemoveInfoOption' },
      { id: 'ms-fm-flt', type: 'toggle', titleKey: 'REMOVE_FILTER_OPTION', subtitleKey: 'REMOVE_FILTER_OPTION_DESC', key: 'YouModRemoveFilterOption' },
      { id: 'ms-fm-rep', type: 'toggle', titleKey: 'REMOVE_REPORT_OPTION', subtitleKey: 'REMOVE_REPORT_OPTION_DESC', key: 'YouModRemoveReportOption' },
      { id: 'ms-fm-ytm', type: 'toggle', titleKey: 'REMOVE_YOUTUBE_MUSIC_OPTION', subtitleKey: 'REMOVE_YOUTUBE_MUSIC_OPTION_DESC', key: 'YouModRemoveYouTubeMusicOption' },
      { id: 'ms-fm-fb', type: 'toggle', titleKey: 'REMOVE_FEED_BACK_OPTION', subtitleKey: 'REMOVE_FEED_BACK_OPTION_DESC', key: 'YouModRemoveFeedBackOption' },
      { id: 'ms-fm-cast', type: 'toggle', titleKey: 'REMOVE_CAST_OPTION', subtitleKey: 'REMOVE_CAST_OPTION_DESC', key: 'YouModRemoveCastOption' },
      { id: 'ms-fm-shuf', type: 'toggle', titleKey: 'REMOVE_SHUFFLE_OPTION', subtitleKey: 'REMOVE_SHUFFLE_OPTION_DESC', key: 'YouModRemoveShuffleOption' },
      { id: 'ms-fm-unsub', type: 'toggle', titleKey: 'REMOVE_UN_SUB_OPTION', subtitleKey: 'REMOVE_UN_SUB_OPTION_DESC', key: 'YouModRemoveUnSubOption' },
      { id: 'ms-fm-hidepl', type: 'toggle', titleKey: 'REMOVE_HIDE_FROM_PLAYLIST_OPTION', subtitleKey: 'REMOVE_HIDE_FROM_PLAYLIST_OPTION_DESC', key: 'YouModRemoveHideFromPlaylistOption' },
      { id: 'ms-fm-help', type: 'toggle', titleKey: 'REMOVE_HELP_OPTION', subtitleKey: 'REMOVE_HELP_OPTION_DESC', key: 'YouModRemoveHelpOption' },
      { id: 'ms-fm-noti', type: 'toggle', titleKey: 'REMOVE_NOTIFY_OPTION', subtitleKey: 'REMOVE_NOTIFY_OPTION_DESC', key: 'YouModRemoveNotifyOption' },
      { id: 'ms-fm-clr', type: 'toggle', titleKey: 'REMOVE_CLEARSCREEN_OPTION', subtitleKey: 'REMOVE_CLEARSCREEN_OPTION_DESC', key: 'YouModRemoveClearScreenOption' },
      { id: 'ms-h-cache', type: 'header', titleKey: 'CACHE' },
      { id: 'ms-auto-cache', type: 'toggle', titleKey: 'AUTO_CLEARCACHE', subtitleKey: 'AUTO_CLEARCACHE_DESC', key: 'YouModAutoClearCache' },
    ],
  },
];

export function createDefaultTabOrder(): TabEntry[] {
  return ALL_TABS.map((t, i) => ({ id: t.id, enabled: i < 5 }));
}

export function createDefaultOverlayOrder(): OverlayButtonEntry[] {
  return ALL_OVERLAY_BUTTONS.map((b) => ({ id: b.id, enabled: true }));
}

/**
 * Exact default values registered in Settings.x and SponsorBlockSettings.x %ctor.
 */
export function createDefaultPrefs(): PrefsMap {
  const defaults: PrefsMap = {
    YouModAutoClearCache: true,
    YouModDownloadMethod: 2,
    YouModYTLogoIndex: 1,
    YouModEnablesBackgroundPlayback: true,
    YouModDownloadManager: true,
    YouModSBButtonKey: true,
    YouModDisableHints: true,
    YouModRewindSeconds: 10,
    YouModForwardSeconds: 10,
    YouModGestureActivationArea: 1,
    YouModLeftSideGesture: 1,
    YouModRightSideGesture: 2,
    YouModGestureHUDSize: 1,
    YouModGestureHUDPosition: 0,
    YouModDefaultStartupTab: 0,
    YouModUseFrostedTabBar: 0,
    YouModHideTabIndicators: false,
    YouModHideTabLabels: false,
    YouModTabOrder: createDefaultTabOrder(),
    YouModOverlayButtonOrder: createDefaultOverlayOrder(),
    // SponsorBlock defaults
    YouModSBEnabled: true,
    YouModSBShowButton: true,
    YouModSBShowNotifications: true,
    YouModSBSegmentsInPlayer: true,
    YouModSBSegmentsInFeed: true,
    YouModSBSegmentsInMiniPlayer: true,
    YouModSBAudioNotification: false,
    YouModSBShowDuration: false,
    YouModSBSkipAlertDuration: 4,
    YouModSBUnskipAlertDuration: 4,
    YouModSBMinDuration: 0,
  };

  for (const cat of SB_CATEGORIES) {
    defaults[`YouModSBAction_${cat.id}`] = cat.defaultAction;
    defaults[`YouModSBColor_${cat.id}`] = cat.defaultColor;
  }

  return defaults;
}

export function evaluateVisibility(
  conditions: VisibilityCondition[] | undefined,
  prefs: PrefsMap
): boolean {
  if (!conditions || conditions.length === 0) return true;
  return conditions.every((cond) => {
    switch (cond.op) {
      case 'boolEquals':
        return Boolean(prefs[cond.key ?? '']) === Boolean(cond.value);
      case 'intEquals':
        return Number(prefs[cond.key ?? ''] ?? 0) === Number(cond.value);
      case 'intGreaterThan':
        return Number(prefs[cond.key ?? ''] ?? 0) > Number(cond.value);
      case 'anyBoolTrue':
        return (cond.keys ?? []).some((k) => Boolean(prefs[k]));
      default:
        return true;
    }
  });
}

export function getActionLocKey(action: number): string {
  switch (action) {
    case 1:
      return 'SB_ACTION_AUTO_SKIP';
    case 2:
      return 'SB_ACTION_ASK';
    case 3:
      return 'SB_ACTION_DISPLAY';
    case 4:
      return 'SB_ACTION_SKIP_TO';
    default:
      return 'SB_ACTION_DISABLE';
  }
}

export function getTabOrderFromPrefs(prefs: PrefsMap): TabEntry[] {
  const saved = prefs.YouModTabOrder;
  const list: TabEntry[] = [];
  if (Array.isArray(saved)) {
    const validIds = new Set(ALL_TABS.map((t) => t.id));
    for (const item of saved) {
      if (item && typeof item === 'object' && validIds.has(item.id)) {
        if (!list.some((x) => x.id === item.id)) {
          list.push({ id: item.id, enabled: Boolean(item.enabled) });
        }
      }
    }
  }
  for (const t of ALL_TABS) {
    if (!list.some((x) => x.id === t.id)) {
      list.push({ id: t.id, enabled: list.length < 5 && !Array.isArray(saved) });
    }
  }
  return list;
}

export function getOverlayOrderFromPrefs(prefs: PrefsMap): OverlayButtonEntry[] {
  const saved = prefs.YouModOverlayButtonOrder;
  const list: OverlayButtonEntry[] = [];
  if (Array.isArray(saved)) {
    const validIds = new Set(ALL_OVERLAY_BUTTONS.map((b) => b.id));
    for (const item of saved) {
      if (item && typeof item === 'object' && validIds.has(item.id)) {
        if (!list.some((x) => x.id === item.id)) {
          list.push({ id: item.id, enabled: Boolean(item.enabled) });
        }
      }
    }
  }
  for (const b of ALL_OVERLAY_BUTTONS) {
    if (!list.some((x) => x.id === b.id)) {
      list.push({ id: b.id, enabled: true });
    }
  }
  return list;
}
