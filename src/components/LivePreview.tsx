import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  Cast,
  Download,
  Loader2,
  MessageSquare,
  Pause,
  Play,
  RefreshCw,
  Scissors,
  Search,
  Share2,
  Shield,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import {
  ALL_TABS,
  SB_CATEGORIES,
  getOverlayOrderFromPrefs,
  getTabOrderFromPrefs,
} from '../data/settingsSchema';
import { LocaleCode, PrefsMap, SBSegmentData } from '../types/youmod';
import { translate } from '../utils/i18n';
import {
  formatSeconds,
  getNumPref,
  getSBAction,
  getSBColor,
  isBoolPref,
} from '../utils/plist';
import { renderOverlayButtonIcon } from './OverlayButtonsEditor';
import { renderTabIcon } from './TabOrderEditor';

interface LivePreviewProps {
  prefs: PrefsMap;
  locale: LocaleCode;
  oled: boolean;
}

const SAMPLE_VIDEOS: { id: string; label: string }[] = [
  { id: 'L_LUpnjgPso', label: 'Fireplace (No Sponsors)' },
  { id: 'dQw4w9WgXcQ', label: 'Never Gonna Give You Up' },
  { id: 'kJQP7kiw5Fk', label: 'Despacito' },
  { id: '9bZkp7q19f0', label: 'Gangnam Style' },
];

function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    const v = url.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const parts = url.pathname.split('/').filter(Boolean);
    const last = parts[parts.length - 1];
    if (last && /^[a-zA-Z0-9_-]{11}$/.test(last)) return last;
  } catch {
    // ignore invalid URL
  }
  return trimmed;
}

export const LivePreview: React.FC<LivePreviewProps> = ({ prefs, locale, oled }) => {
  const [videoInput, setVideoInput] = useState('dQw4w9WgXcQ');
  const [activeVideoId, setActiveVideoId] = useState('dQw4w9WgXcQ');
  const [segments, setSegments] = useState<SBSegmentData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [duration, setDuration] = useState(213);
  const [currentTime, setCurrentTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [banner, setBanner] = useState<{
    message: string;
    buttonTitle?: string;
    onAction?: () => void;
    accent: string;
  } | null>(null);
  const skippedSetRef = useRef<Set<string>>(new Set());
  const bannerTimerRef = useRef<number | null>(null);

  const sbEnabled = isBoolPref(prefs, 'YouModSBEnabled', true);
  const sbShowMarkers = isBoolPref(prefs, 'YouModSBSegmentsInPlayer', true);
  const sbShowDuration = isBoolPref(prefs, 'YouModSBShowDuration', false);
  const sbShowNotifications = isBoolPref(prefs, 'YouModSBShowNotifications', true);
  const sbMinDuration = getNumPref(prefs, 'YouModSBMinDuration', 0);
  const sbSkipAlertSec = Math.max(2, getNumPref(prefs, 'YouModSBSkipAlertDuration', 4));
  const sbUnskipAlertSec = Math.max(2, getNumPref(prefs, 'YouModSBUnskipAlertDuration', 4));

  const ytLogoIndex = getNumPref(prefs, 'YouModYTLogoIndex', 1);
  const hideNavNoti = isBoolPref(prefs, 'YouModHideNotificationButton', false);
  const hideNavSearch = isBoolPref(prefs, 'YouModHideSearchButton', false);
  const hideNavCast = isBoolPref(prefs, 'YouModHideCastButtonNavigationBar', false);
  const hideTabIndi = isBoolPref(prefs, 'YouModHideTabIndicators', false);
  const hideTabLabels = isBoolPref(prefs, 'YouModHideTabLabels', false);
  const frostedTabBar = getNumPref(prefs, 'YouModUseFrostedTabBar', 0);
  const hideComments = isBoolPref(prefs, 'YouModHideCommentsSection', false);
  const hideRelated = isBoolPref(prefs, 'YouModHideRelatedVideos', false);
  const downloadMgrEnabled = isBoolPref(prefs, 'YouModDownloadManager', true);

  const enabledTabs = getTabOrderFromPrefs(prefs).filter((t) => t.enabled);
  const overlayButtons = getOverlayOrderFromPrefs(prefs).filter(
    (b) => b.enabled && (b.id !== 'download.video' || downloadMgrEnabled)
  );

  const showBanner = useCallback(
    (
      message: string,
      accent: string,
      durationSec: number,
      buttonTitle?: string,
      onAction?: () => void
    ) => {
      if (bannerTimerRef.current) window.clearTimeout(bannerTimerRef.current);
      setBanner({ message, accent, buttonTitle, onAction });
      bannerTimerRef.current = window.setTimeout(() => {
        setBanner(null);
      }, durationSec * 1000);
    },
    []
  );

  const fetchSponsorBlock = useCallback(async (vid: string) => {
    const cleanId = extractYouTubeId(vid);
    if (!cleanId) return;
    setActiveVideoId(cleanId);
    setLoading(true);
    setError(null);
    setCurrentTime(0);
    setPlaying(false);
    setBanner(null);
    skippedSetRef.current.clear();

    const categories = encodeURIComponent(
      JSON.stringify(SB_CATEGORIES.map((c) => c.id))
    );
    const url = `https://sponsor.ajay.app/api/skipSegments?videoID=${encodeURIComponent(
      cleanId
    )}&categories=${categories}`;

    try {
      const res = await fetch(url);
      if (res.status === 404) {
        setSegments([]);
        setError('No SponsorBlock segments found for this video ID.');
      } else if (!res.ok) {
        setSegments([]);
        setError(`SponsorBlock API returned status ${res.status}.`);
      } else {
        const data = (await res.json()) as SBSegmentData[];
        setSegments(Array.isArray(data) ? data : []);
        const maxDur = data.reduce(
          (acc, s) => Math.max(acc, s.videoDuration || 0, s.segment[1] || 0),
          0
        );
        setDuration(maxDur > 0 ? maxDur : 213);
      }
    } catch {
      setSegments([]);
      setError('Unable to reach sponsor.ajay.app from this network.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSponsorBlock('dQw4w9WgXcQ');
  }, [fetchSponsorBlock]);

  // Active segments matching the user's configured category actions & min duration
  const activeSegments = useMemo(() => {
    if (!sbEnabled) return [];
    return segments.filter((seg) => {
      const action = getSBAction(prefs, seg.category);
      if (action === 0) return false;
      const isHighlight = seg.category === 'poi_highlight';
      if (!isHighlight && seg.segment[1] - seg.segment[0] < sbMinDuration) {
        return false;
      }
      return true;
    });
  }, [segments, prefs, sbEnabled, sbMinDuration]);

  // Effective duration without skippable segments
  const netDuration = useMemo(() => {
    const skipped = activeSegments
      .filter((s) => s.category !== 'poi_highlight')
      .reduce((sum, s) => sum + Math.max(0, s.segment[1] - s.segment[0]), 0);
    return Math.max(0, duration - skipped);
  }, [activeSegments, duration]);

  // Simulated playback clock & live SponsorBlock rule engine
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5;
        if (next >= duration) {
          setPlaying(false);
          return duration;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(id);
  }, [playing, duration]);

  useEffect(() => {
    if (!sbEnabled || !playing) return;
    for (const seg of activeSegments) {
      if (seg.category === 'poi_highlight') continue;
      if (skippedSetRef.current.has(seg.UUID)) continue;
      const [start, end] = seg.segment;
      if (currentTime >= start && currentTime < end - 0.5) {
        const action = getSBAction(prefs, seg.category);
        const catMeta = SB_CATEGORIES.find((c) => c.id === seg.category);
        const color = getSBColor(prefs, seg.category, catMeta?.defaultColor ?? '#00D400');
        const catLabel = translate(locale, `SB_CAT_${seg.category}`, seg.category);

        if (action === 1) {
          // Auto-skip
          skippedSetRef.current.add(seg.UUID);
          const resumeAt = start;
          setCurrentTime(end);
          if (sbShowNotifications) {
            showBanner(
              translate(locale, 'SB_SKIPPED').replace('%@', catLabel),
              color,
              sbUnskipAlertSec,
              translate(locale, 'SB_UNSKIP'),
              () => {
                setCurrentTime(resumeAt);
                setBanner(null);
              }
            );
          }
          break;
        } else if (action === 2) {
          // Ask before skipping
          skippedSetRef.current.add(seg.UUID);
          showBanner(
            translate(locale, 'SB_DETECTED').replace('%@', catLabel).replace('\n', ' '),
            color,
            sbSkipAlertSec,
            translate(locale, 'SB_SKIP_NOW'),
            () => {
              setCurrentTime(end);
              setBanner(null);
            }
          );
          break;
        }
      }
    }
  }, [
    currentTime,
    playing,
    sbEnabled,
    activeSegments,
    prefs,
    locale,
    sbShowNotifications,
    sbSkipAlertSec,
    sbUnskipAlertSec,
    showBanner,
  ]);

  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';
  const phoneSurface = oled ? 'bg-black' : 'bg-[#0f0f0f]';

  const videoActions = [
    { key: 'YouModRemoveVideoLikeButton', label: 'Like', icon: ThumbsUp },
    { key: 'YouModRemoveVideoDislikeButton', label: 'Dislike', icon: ThumbsDown },
    { key: 'YouModRemoveVideoShareButton', label: 'Share', icon: Share2 },
    { key: 'YouModRemoveVideoDownloadButton', label: 'Download', icon: Download },
    { key: 'YouModRemoveVideoClipButton', label: 'Clip', icon: Scissors },
    { key: 'YouModRemoveVideoSaveButton', label: 'Save', icon: Bookmark },
  ].filter((a) => !isBoolPref(prefs, a.key, false));

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-[#9933e6]" />
          <h2 className="text-xl font-semibold text-white">Live Preview &amp; SponsorBlock</h2>
        </div>
        <p className="mt-1 text-xs text-zinc-400">
          Preview how your YouMod settings affect the YouTube player, navbar, actions, and tab bar — backed by the live <span className="font-mono text-zinc-300">sponsor.ajay.app</span> API.
        </p>
      </div>

      {/* Real SponsorBlock API Lookup */}
      <div className={`rounded-xl border p-4 space-y-3 ${cardBg}`}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void fetchSponsorBlock(videoInput);
          }}
          className="flex flex-col sm:flex-row gap-2"
        >
          <input
            type="text"
            value={videoInput}
            onChange={(e) => setVideoInput(e.target.value)}
            placeholder="Paste YouTube URL or 11-char video ID"
            className={`flex-1 rounded-lg border border-zinc-700 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:border-[#9933e6] focus:outline-none ${
              oled ? 'bg-zinc-950' : 'bg-[#212121]'
            }`}
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9933e6] px-4 py-2 text-xs font-medium text-white hover:bg-[#ad4ff0] disabled:opacity-50 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            Fetch Segments
          </button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {SAMPLE_VIDEOS.map((sv) => (
            <button
              key={sv.id}
              type="button"
              onClick={() => {
                setVideoInput(sv.id);
                void fetchSponsorBlock(sv.id);
              }}
              className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                activeVideoId === sv.id
                  ? 'border-[#9933e6] bg-[#9933e6]/20 text-white'
                  : 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {sv.label}
            </button>
          ))}
        </div>
        {error && <p className="text-xs text-amber-400">{error}</p>}
      </div>

      {/* Side-by-side: Simulated Phone + Returned Segments */}
      <div className="grid gap-6 xl:grid-cols-[400px_1fr]">
        {/* Interactive Phone Mock */}
        <div
          className={`mx-auto w-full max-w-[390px] overflow-hidden rounded-[2rem] border-4 border-zinc-800 shadow-2xl flex flex-col ${phoneSurface}`}
        >
          {/* Navigation Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-800/70">
            <div className="flex items-center gap-1.5 min-h-[24px]">
              {ytLogoIndex !== 3 && (
                <>
                  <span className="inline-flex h-5 w-7 items-center justify-center rounded-md bg-red-600 text-[10px] font-bold text-white">
                    ▶
                  </span>
                  <span className="text-sm font-bold tracking-tight text-white">
                    {ytLogoIndex === 1 ? 'Premium' : 'YouTube'}
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-3 text-zinc-200">
              {!hideNavCast && <Cast className="h-4 w-4" />}
              {!hideNavNoti && <Bell className="h-4 w-4" />}
              {!hideNavSearch && <Search className="h-4 w-4" />}
            </div>
          </div>

          {/* Player Viewport */}
          <div className="relative aspect-video w-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-black overflow-hidden">
            {/* Simulated Video Surface */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <div className="text-[11px] font-mono text-zinc-500 mb-1">
                youtube.com/watch?v={activeVideoId}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (currentTime >= duration) setCurrentTime(0);
                  setPlaying((p) => !p);
                }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white border border-white/20 hover:bg-black/80 cursor-pointer"
                aria-label={playing ? 'Pause preview' : 'Play preview'}
              >
                {playing ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5 ml-0.5" />
                )}
              </button>
            </div>

            {/* Overlay Buttons (Top-Right) */}
            <div className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-white backdrop-blur-sm border border-white/10">
              {overlayButtons.map((b) => (
                <span
                  key={b.id}
                  className="flex h-5 w-5 items-center justify-center"
                >
                  {renderOverlayButtonIcon(b.id, 'h-3 w-3')}
                </span>
              ))}
            </div>

            {/* SponsorBlock Skip/Ask Notification Pill */}
            {banner && (
              <div
                className="absolute left-3 right-3 bottom-9 flex items-center justify-between gap-2 rounded-xl bg-zinc-900/95 px-3 py-2 text-xs text-white shadow-lg border"
                style={{ borderColor: banner.accent }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Shield className="h-3.5 w-3.5 shrink-0" style={{ color: banner.accent }} />
                  <span className="truncate">{banner.message}</span>
                </div>
                {banner.buttonTitle && banner.onAction && (
                  <button
                    type="button"
                    onClick={banner.onAction}
                    className="shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold text-black cursor-pointer"
                    style={{ backgroundColor: banner.accent }}
                  >
                    {banner.buttonTitle}
                  </button>
                )}
              </div>
            )}

            {/* Seekbar + Segment Markers */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-3 pb-2 pt-4">
              <div className="relative h-2 w-full rounded-full bg-white/25 overflow-hidden">
                {sbEnabled &&
                  sbShowMarkers &&
                  activeSegments.map((seg) => {
                    const catMeta = SB_CATEGORIES.find((c) => c.id === seg.category);
                    const color = getSBColor(
                      prefs,
                      seg.category,
                      catMeta?.defaultColor ?? '#00D400'
                    );
                    const leftPct = Math.min(100, (seg.segment[0] / Math.max(duration, 1)) * 100);
                    const widthPct = Math.max(
                      1.2,
                      ((seg.segment[1] - seg.segment[0]) / Math.max(duration, 1)) * 100
                    );
                    return (
                      <div
                        key={seg.UUID}
                        title={`${translate(locale, `SB_CAT_${seg.category}`, seg.category)} (${formatSeconds(
                          seg.segment[0]
                        )}–${formatSeconds(seg.segment[1])})`}
                        className="absolute top-0 bottom-0 opacity-90"
                        style={{
                          left: `${leftPct}%`,
                          width: `${Math.min(widthPct, 100 - leftPct)}%`,
                          backgroundColor: color,
                        }}
                      />
                    );
                  })}
                <div
                  className="relative z-10 h-full bg-red-600/80 pointer-events-none"
                  style={{ width: `${(currentTime / Math.max(duration, 1)) * 100}%` }}
                />
                <input
                  type="range"
                  min={0}
                  max={duration}
                  step={0.5}
                  value={currentTime}
                  onChange={(e) => {
                    skippedSetRef.current.clear();
                    setCurrentTime(Number(e.target.value));
                  }}
                  className="absolute inset-0 z-20 h-full w-full opacity-0 cursor-pointer"
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-[10px] font-mono text-zinc-200">
                <span>
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                  {sbEnabled && sbShowDuration && netDuration < duration && (
                    <span className="ml-1.5 text-[#c084fc]">
                      ({formatSeconds(netDuration)})
                    </span>
                  )}
                </span>
                <span>{activeSegments.length} active</span>
              </div>
            </div>
          </div>

          {/* Video Meta & Actions */}
          <div className="flex-1 p-3 space-y-3">
            <div>
              <div className="text-sm font-semibold text-white">
                Preview Video ({activeVideoId})
              </div>
              <div className="text-[11px] text-zinc-400">
                {oled ? 'OLED pure black theme' : 'Standard dark theme'} ·{' '}
                {overlayButtons.length} overlay buttons
              </div>
            </div>

            {videoActions.length > 0 && (
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {videoActions.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-[11px] text-zinc-200"
                  >
                    <Icon className="h-3 w-3" />
                    {label}
                  </div>
                ))}
              </div>
            )}

            {!hideComments && (
              <div className="rounded-xl bg-zinc-900/70 border border-zinc-800/80 p-2.5 flex items-start gap-2">
                <MessageSquare className="h-3.5 w-3.5 mt-0.5 text-zinc-400 shrink-0" />
                <div className="text-[11px] text-zinc-400">
                  Comments preview visible. Toggle &ldquo;Hide comments section&rdquo; in Player to remove.
                </div>
              </div>
            )}

            {!hideRelated && (
              <div className="space-y-2">
                <div className="flex gap-2.5 items-center">
                  <div className="h-12 w-20 shrink-0 rounded-lg bg-zinc-800/80" />
                  <div className="space-y-1 flex-1">
                    <div className="h-2.5 w-3/4 rounded bg-zinc-800" />
                    <div className="h-2 w-1/2 rounded bg-zinc-800/70" />
                  </div>
                </div>
                <div className="flex gap-2.5 items-center">
                  <div className="h-12 w-20 shrink-0 rounded-lg bg-zinc-800/80" />
                  <div className="space-y-1 flex-1">
                    <div className="h-2.5 w-2/3 rounded bg-zinc-800" />
                    <div className="h-2 w-2/5 rounded bg-zinc-800/70" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Tab Bar */}
          <div
            className={`border-t border-zinc-800/80 px-2 py-2 flex items-center justify-around ${
              frostedTabBar === 1 ? 'bg-zinc-900/70 backdrop-blur-md' : phoneSurface
            }`}
          >
            {enabledTabs.map((entry, idx) => {
              const meta = ALL_TABS.find((t) => t.id === entry.id);
              const label = translate(locale, meta?.labelKey ?? entry.id, entry.id);
              return (
                <div
                  key={entry.id}
                  className={`relative flex flex-col items-center gap-0.5 ${
                    idx === 0 ? 'text-white' : 'text-zinc-400'
                  }`}
                >
                  <div className="relative">
                    {entry.id === 'create' ? (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-zinc-500">
                        {renderTabIcon(entry.id, 'h-3.5 w-3.5', idx === 0)}
                      </div>
                    ) : (
                      renderTabIcon(entry.id, 'h-4 w-4', idx === 0)
                    )}
                    {!hideTabIndi && entry.id === 'subscriptions' && (
                      <span className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-red-500" />
                    )}
                  </div>
                  {!hideTabLabels && entry.id !== 'create' && (
                    <span className="max-w-[52px] truncate text-[9px]">{label}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Segments List returned by SponsorBlock */}
        <div className={`rounded-xl border p-4 space-y-3 ${cardBg}`}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">
              SponsorBlock Segments ({segments.length})
            </h3>
            <span className="text-xs text-zinc-400">
              {activeSegments.length} matching rules
            </span>
          </div>

          {segments.length === 0 && !loading && (
            <div className="rounded-lg border border-dashed border-zinc-800 p-6 text-center text-xs text-zinc-400">
              No segments loaded for <span className="font-mono">{activeVideoId}</span>.
            </div>
          )}

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {segments.map((seg) => {
              const catMeta = SB_CATEGORIES.find((c) => c.id === seg.category);
              const color = getSBColor(
                prefs,
                seg.category,
                catMeta?.defaultColor ?? '#00D400'
              );
              const action = getSBAction(prefs, seg.category);
              const enabled = sbEnabled && action !== 0;
              return (
                <button
                  key={seg.UUID}
                  type="button"
                  onClick={() => {
                    skippedSetRef.current.clear();
                    setCurrentTime(Math.max(0, seg.segment[0] - 1));
                    setPlaying(true);
                  }}
                  className={`w-full flex items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition-colors hover:border-zinc-600 cursor-pointer ${
                    oled ? 'bg-zinc-950 border-zinc-800/80' : 'bg-[#212121] border-zinc-800'
                  } ${!enabled ? 'opacity-50' : ''}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-zinc-100 truncate">
                        {translate(locale, `SB_CAT_${seg.category}`, seg.category)}
                      </div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        {formatSeconds(seg.segment[0])} → {formatSeconds(seg.segment[1])} (
                        {(seg.segment[1] - seg.segment[0]).toFixed(1)}s)
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium text-zinc-300">
                    {action === 0
                      ? translate(locale, 'SB_ACTION_DISABLE')
                      : action === 1
                      ? translate(locale, 'SB_ACTION_AUTO_SKIP')
                      : action === 2
                      ? translate(locale, 'SB_ACTION_ASK')
                      : action === 4
                      ? translate(locale, 'SB_ACTION_SKIP_TO')
                      : translate(locale, 'SB_ACTION_DISPLAY')}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
