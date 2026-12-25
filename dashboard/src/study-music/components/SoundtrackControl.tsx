import { useEffect, useRef, useState } from "react";
import { ExternalLink, SlidersHorizontal, Volume2, VolumeX } from "lucide-react";
import { STUDY_PRESETS } from "../data/presets";
import type { AudioPreset, MixerState } from "../types";
import {
  announceSoundtrackMixer,
  announceSoundtrackPlayback,
  claimInitialSoundtrackAutoplay,
  createSoundtrackMixer,
  getSelectedSoundtrackPreset,
  getSoundtrackMasterVolume,
  getSoundtrackPlaybackState,
  MIXER_CHANGED_EVENT,
  PLAYBACK_CHANGED_EVENT,
  PRESET_CHANGED_EVENT,
  saveSelectedSoundtrackPreset,
  saveSoundtrackMasterVolume,
  VOLUME_CHANGED_EVENT,
} from "../soundtrackPreferences";

export function SoundtrackControl() {
  const [preset, setPreset] = useState(getSelectedSoundtrackPreset);
  const [volume, setVolume] = useState(getSoundtrackMasterVolume);
  const [mixer, setMixer] = useState(() => createSoundtrackMixer(preset, volume));
  const [isPlaying, setIsPlaying] = useState(getSoundtrackPlaybackState);
  const [isBusy, setIsBusy] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePresetChange = (event: Event) => {
      const presetId = (event as CustomEvent<string>).detail;
      const nextPreset = STUDY_PRESETS.find((item) => item.id === presetId);
      if (!nextPreset) return;
      setPreset(nextPreset);
      setMixer((current) => createSoundtrackMixer(nextPreset, current.masterVolume));
    };
    const handleVolumeChange = (event: Event) => {
      const nextVolume = (event as CustomEvent<number>).detail;
      if (!Number.isFinite(nextVolume)) return;
      setVolume(nextVolume);
      setMixer((current) => ({ ...current, masterVolume: nextVolume }));
    };
    const handlePlaybackChange = (event: Event) => {
      setIsPlaying(Boolean((event as CustomEvent<boolean>).detail));
    };
    const handleMixerChange = (event: Event) => {
      const nextMixer = (event as CustomEvent<MixerState>).detail;
      if (!nextMixer || !Number.isFinite(nextMixer.masterVolume)) return;
      setMixer(nextMixer);
      setVolume(nextMixer.masterVolume);
    };

    window.addEventListener(PRESET_CHANGED_EVENT, handlePresetChange);
    window.addEventListener(VOLUME_CHANGED_EVENT, handleVolumeChange);
    window.addEventListener(MIXER_CHANGED_EVENT, handleMixerChange);
    window.addEventListener(PLAYBACK_CHANGED_EVENT, handlePlaybackChange);
    return () => {
      window.removeEventListener(PRESET_CHANGED_EVENT, handlePresetChange);
      window.removeEventListener(VOLUME_CHANGED_EVENT, handleVolumeChange);
      window.removeEventListener(MIXER_CHANGED_EVENT, handleMixerChange);
      window.removeEventListener(PLAYBACK_CHANGED_EVENT, handlePlaybackChange);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!claimInitialSoundtrackAutoplay()) return;
    const promptTimer = window.setTimeout(() => {
      setError("Your browser may block autoplay. Click the speaker to start the soundtrack.");
      setIsOpen(true);
    }, 1500);
    void import("../lib/audioEngine")
      .then(({ audioEngine }) => audioEngine.startPreset(preset, mixer))
      .then(() => {
        window.clearTimeout(promptTimer);
        setIsPlaying(true);
        setError("");
        setIsOpen(false);
        announceSoundtrackPlayback(true);
      })
      .catch((cause: unknown) => {
        window.clearTimeout(promptTimer);
        console.warn("Initial soundtrack autoplay was blocked or unavailable.", cause);
        setError("Autoplay may be blocked. Click the speaker to start the soundtrack.");
        setIsOpen(true);
      })
    return () => window.clearTimeout(promptTimer);
  }, []);

  async function togglePlayback() {
    if (isBusy) return;
    setIsBusy(true);
    setError("");
    try {
      const { audioEngine } = await import("../lib/audioEngine");
      if (isPlaying) {
        audioEngine.pause();
        setIsPlaying(false);
        announceSoundtrackPlayback(false);
      } else {
        await audioEngine.startPreset(preset, mixer);
        setIsPlaying(true);
        announceSoundtrackPlayback(true);
      }
    } catch (cause) {
      console.error("Could not change soundtrack playback.", cause);
      setIsPlaying(false);
      announceSoundtrackPlayback(false);
      setError("Soundtrack unavailable. Check your browser audio settings.");
    } finally {
      setIsBusy(false);
    }
  }

  async function selectPreset(presetId: string) {
    const nextPreset = STUDY_PRESETS.find((item) => item.id === presetId);
    if (!nextPreset) return;

    const nextMixer = createSoundtrackMixer(nextPreset, volume);
    setPreset(nextPreset);
    setMixer(nextMixer);
    saveSelectedSoundtrackPreset(nextPreset.id);
    announceSoundtrackMixer(nextMixer);
    setError("");
    if (!isPlaying) return;

    setIsBusy(true);
    try {
      const { audioEngine } = await import("../lib/audioEngine");
      await audioEngine.startPreset(nextPreset, nextMixer);
      announceSoundtrackPlayback(true);
    } catch (cause) {
      console.error("Could not change the active soundtrack.", cause);
      setIsPlaying(false);
      announceSoundtrackPlayback(false);
      setError("That soundscape could not start. Try another preset.");
    } finally {
      setIsBusy(false);
    }
  }

  function updateVolume(nextVolume: number) {
    setVolume(nextVolume);
    const nextMixer: MixerState = { ...mixer, masterVolume: nextVolume };
    setMixer(nextMixer);
    saveSoundtrackMasterVolume(nextVolume);
    announceSoundtrackMixer(nextMixer);
    if (!isPlaying) return;

    void import("../lib/audioEngine")
      .then(({ audioEngine }) => audioEngine.applyMixerState(nextMixer))
      .catch((cause: unknown) => {
        console.error("Could not update soundtrack volume.", cause);
        setError("The soundtrack volume could not be updated.");
      });
  }

  const studioUrl = `${import.meta.env.BASE_URL}?collection=study-music`;

  return (
    <div
      ref={containerRef}
      className="group relative inline-flex shrink-0 flex-col items-center"
    >
      {isOpen && (
        <section
          id="soundtrack-editor"
          aria-label="Soundtrack settings"
          className="absolute right-0 top-full z-[100] mt-9 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-border-medium bg-root/95 p-4 text-text-primary shadow-2xl backdrop-blur-xl"
        >
          <div className="mb-4 flex items-center gap-2 border-b border-border-subtle pb-3">
            <SlidersHorizontal className="h-4 w-4 text-accent" />
            <div>
              <h2 className="text-sm font-semibold">Soundtrack settings</h2>
              <p className="text-xs text-text-secondary">{preset.name}</p>
            </div>
          </div>

          <label className="block text-xs font-medium text-text-secondary" htmlFor="soundtrack-preset">
            Soundscape
          </label>
          <select
            id="soundtrack-preset"
            value={preset.id}
            onChange={(event) => void selectPreset(event.target.value)}
            disabled={isBusy}
            className="mt-1.5 w-full rounded-lg border border-border-medium bg-elevated px-3 py-2 text-sm text-text-primary outline-none focus:border-accent"
          >
            {STUDY_PRESETS.map((item: AudioPreset) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs">
              <label htmlFor="soundtrack-volume" className="text-text-secondary">Master volume</label>
              <span className="font-mono text-accent">{Math.round(volume * 100)}%</span>
            </div>
            <input
              id="soundtrack-volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(event) => updateVolume(Number(event.target.value))}
              className="w-full accent-accent"
            />
          </div>

          <a
            href={studioUrl}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-bright"
          >
            Open Sound Studio <ExternalLink className="h-3.5 w-3.5" />
          </a>
          {error && <p role="status" className="mt-3 text-xs text-diff-changed">{error}</p>}
        </section>
      )}

      <button
        type="button"
        aria-label={isPlaying ? "Pause soundtrack" : "Play soundtrack"}
        aria-pressed={isPlaying}
        title={error || `${isPlaying ? "Pause" : "Play"} ${preset.name}`}
        onClick={() => void togglePlayback()}
        disabled={isBusy}
        className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition disabled:cursor-wait disabled:opacity-70 ${
          isPlaying
            ? "border-accent/60 bg-accent/20 text-accent"
            : "border-border-medium bg-root/90 text-text-secondary hover:border-accent/50 hover:text-accent"
        }`}
      >
        {isPlaying ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="soundtrack-editor"
        onClick={() => setIsOpen((open) => !open)}
        className={`absolute left-1/2 top-full z-[101] -translate-x-1/2 whitespace-nowrap rounded-full border border-border-subtle bg-root/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-text-secondary shadow-md backdrop-blur-xl transition-all hover:border-accent/50 hover:text-accent ${
          isOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100"
        }`}
      >
        Edit
      </button>
    </div>
  );
}
