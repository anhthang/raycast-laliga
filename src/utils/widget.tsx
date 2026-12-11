import { Action, Icon, launchCommand, LaunchType } from "@raycast/api";
import { useEffect } from "react";
import { isFinished, isLive } from "../api";
import { Match, Team } from "../types";

// The value of a club preference that follows no club.
export const ANY_CLUB = "all";

// A match that kicked off this long ago may still be in progress.
const LIVE_WINDOW_HOURS = 3;

/**
 * Options for a widget's `useCachedPromise`. Widgets can't show the hook's default failure toast while they load, so
 * they report the error in their empty state instead.
 */
export const widgetPromiseOptions = { onError: () => undefined };

const nickname = (team: Team) => team.nickname;

// Such as "Real Madrid 2–1 Barcelona"; a match just kicked off may have no score yet.
export const formatScore = (match: Match, name: (team: Team) => string = nickname) =>
  `${name(match.home_team)} ${match.home_score ?? 0}–${match.away_score ?? 0} ${name(match.away_team)}`;

// The status of a match in play, or past its kick-off while the feed still says it hasn't started.
export const getLiveStatus = (match: Match, short = false) => {
  if (match.status === "HalfTime") return short ? "HT" : "Half-time";

  return isLive(match) ? "Live" : "Kick-off";
};

export const isPlaying = (match: Match, teamSlug: string) =>
  match.home_team.slug === teamSlug || match.away_team.slug === teamSlug;

const HOUR_MS = 60 * 60 * 1000;
const LIVE_REFRESH_MS = 60 * 1000;
// setTimeout fires at once for delays past about 24.8 days, so only wait for kick-offs this close.
const KICKOFF_WAIT_MS = 24 * HOUR_MS;

/**
 * While a widget's card is visible, reloads it when the next of these matches kicks off, then every minute while one
 * is in play. Raycast keeps a visible widget running, so the timers last until the card is hidden.
 */
export const useMatchRefresh = (matches: Match[], revalidate: () => void) => {
  // The kick-off time is part of the key, so a time that arrives later or moves re-arms the timer.
  const key = matches.map((m) => `${m.id}:${m.status}:${m.date ? new Date(m.date).getTime() : ""}`).join();

  useEffect(() => {
    const now = Date.now();
    const kickoffs = matches
      .filter((m): m is Match & { date: Date } => Boolean(m.date) && !isFinished(m))
      .map((m) => new Date(m.date).getTime());

    const inPlay = kickoffs.some((k) => k <= now && now - k < LIVE_WINDOW_HOURS * HOUR_MS);
    if (inPlay) {
      const interval = setInterval(revalidate, LIVE_REFRESH_MS);
      return () => clearInterval(interval);
    }

    const next = Math.min(...kickoffs.filter((k) => k > now));
    if (!Number.isFinite(next) || next - now > KICKOFF_WAIT_MS) return;

    let interval: NodeJS.Timeout | undefined;
    const timeout = setTimeout(() => {
      revalidate();
      // The feed often still says PreMatch at kick-off, which leaves the key unchanged and this effect in place, so
      // start polling here instead of waiting for the response to change it.
      interval = setInterval(revalidate, LIVE_REFRESH_MS);
    }, next - now);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [key]);
};

export const RefreshAction = (props: { onRefresh: () => void }) => (
  <Action title="Refresh" icon={Icon.ArrowClockwise} onAction={props.onRefresh} />
);

// Widgets can't push views, so they open one of the extension's commands instead.
export const OpenCommandAction = (props: { title: string; icon: Icon; command: string }) => (
  <Action
    title={props.title}
    icon={props.icon}
    onAction={() => launchCommand({ name: props.command, type: LaunchType.UserInitiated })}
  />
);
