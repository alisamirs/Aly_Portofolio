import { STUDY_PRESETS } from "./data/presets";
import type { AudioPreset, MixerState } from "./types";

const PRESET_STORAGE_KEY = "study-music-preset";
const VOLUME_STORAGE_KEY = "study-music-master-volume";
const AUTOPLAY_ATTEMPT_STORAGE_KEY = "study-music-autoplay-attempted";
export const PRESET_CHANGED_EVENT = "study-music:preset-changed";
export const VOLUME_CHANGED_EVENT = "study-music:volume-changed";
export const MIXER_CHANGED_EVENT = "study-music:mixer-changed";
export const PLAYBACK_CHANGED_EVENT = "study-music:playback-changed";
export const DEFAULT_PRESET_ID = "neon-nights";
const DEFAULT_MASTER_VOLUME = 0.85;
let soundtrackIsPlaying = false;
let initialAutoplayClaimed = false;

export function getSelectedSoundtrackPreset(): AudioPreset {
  try {
    const presetId = localStorage.getItem(PRESET_STORAGE_KEY);
    return (
      STUDY_PRESETS.find((preset) => preset.id === presetId) ??
      STUDY_PRESETS.find((preset) => preset.id === DEFAULT_PRESET_ID) ??
      STUDY_PRESETS[0]
    );
  } catch {
    return (
      STUDY_PRESETS.find((preset) => preset.id === DEFAULT_PRESET_ID) ??
      STUDY_PRESETS[0]
    );
  }
}

export function saveSelectedSoundtrackPreset(presetId: string): void {
  try {
    localStorage.setItem(PRESET_STORAGE_KEY, presetId);
  } catch {
    // Keep the current selection for this page when storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent(PRESET_CHANGED_EVENT, { detail: presetId }));
}

export function getSoundtrackMasterVolume(): number {
  try {
    const storedVolume = localStorage.getItem(VOLUME_STORAGE_KEY);
    if (storedVolume === null) return DEFAULT_MASTER_VOLUME;
    const volume = Number(storedVolume);
    return Number.isFinite(volume) ? Math.min(1, Math.max(0, volume)) : DEFAULT_MASTER_VOLUME;
  } catch {
    return DEFAULT_MASTER_VOLUME;
  }
}

export function saveSoundtrackMasterVolume(volume: number): void {
  const safeVolume = Math.min(1, Math.max(0, volume));
  try {
    localStorage.setItem(VOLUME_STORAGE_KEY, String(safeVolume));
  } catch {
    // Keep the current volume for this page when storage is unavailable.
  }
  window.dispatchEvent(new CustomEvent(VOLUME_CHANGED_EVENT, { detail: safeVolume }));
}

export function createSoundtrackMixer(
  preset: AudioPreset,
  masterVolume = getSoundtrackMasterVolume(),
): MixerState {
  return {
    masterVolume,
    tempo: preset.bpm,
    pitchKey: preset.key,
    keysVol: preset.levels.keys,
    padVol: preset.levels.pad,
    arpVol: preset.levels.arp,
    binauralVol: preset.levels.binaural,
    rainVol: preset.levels.rain,
    windVol: preset.levels.wind,
    fireVol: preset.levels.fire,
    vinylVol: preset.levels.vinyl,
    isMuted: false,
  };
}

export function announceSoundtrackPlayback(isPlaying: boolean): void {
  soundtrackIsPlaying = isPlaying;
  window.dispatchEvent(new CustomEvent(PLAYBACK_CHANGED_EVENT, { detail: isPlaying }));
}

export function getSoundtrackPlaybackState(): boolean {
  return soundtrackIsPlaying;
}

export function claimInitialSoundtrackAutoplay(): boolean {
  if (initialAutoplayClaimed || soundtrackIsPlaying) return false;
  initialAutoplayClaimed = true;
  try {
    if (localStorage.getItem(AUTOPLAY_ATTEMPT_STORAGE_KEY)) return false;
    localStorage.setItem(AUTOPLAY_ATTEMPT_STORAGE_KEY, "true");
  } catch {
    // Limit this to one attempt for the current page when storage is unavailable.
  }
  return true;
}

export function announceSoundtrackMixer(mixer: MixerState): void {
  window.dispatchEvent(new CustomEvent(MIXER_CHANGED_EVENT, { detail: mixer }));
}
