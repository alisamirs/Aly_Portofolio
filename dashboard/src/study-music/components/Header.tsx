import React from 'react';
import { Play, Pause, Headphones, Eye } from 'lucide-react';
import { AudioPreset, VisualizerMode } from '../types';
import { ThemePicker } from '../../components/ThemePicker';

interface Props {
  activePreset: AudioPreset;
  isPlaying: boolean;
  isStarting: boolean;
  onTogglePlay: () => void;
  visualizerMode: VisualizerMode;
  onChangeVisualizerMode: (mode: VisualizerMode) => void;
}

const VISUALIZER_MODES: { id: VisualizerMode; label: string }[] = [
  { id: 'waves', label: '🌊 Waves' },
  { id: 'starfield', label: '✨ Stars' },
  { id: 'equalizer', label: '📊 Equalizer' },
];

export const Header: React.FC<Props> = ({
  activePreset,
  isPlaying,
  isStarting,
  onTogglePlay,
  visualizerMode,
  onChangeVisualizerMode,
}) => {
  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-lg border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20">
            <Headphones className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-100 text-base lg:text-lg tracking-tight flex items-center gap-2">
              Study Beats & Soundscape
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Relax & Focus
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Playing: <span className="text-indigo-300 font-semibold">{activePreset.name}</span> ({activePreset.bpm} BPM)
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <a
            href={import.meta.env.BASE_URL}
            aria-label="Return to Portfolio"
            title="Return to Portfolio"
            className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-indigo-500 hover:text-white"
          >
            <span aria-hidden="true" className="sm:hidden">←</span>
            <span className="hidden sm:inline">← Portfolio</span>
          </a>
          <ThemePicker />
          {/* Visualizer Mode Switcher */}
          <div className="hidden md:flex items-center gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800">
            <span className="px-2 text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
              <Eye className="w-3 h-3" /> Visual
            </span>
            {VISUALIZER_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => onChangeVisualizerMode(mode.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  visualizerMode === mode.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* Master Play/Pause Header Button */}
          <button
            onClick={() => void onTogglePlay()}
            disabled={isStarting}
            title={isStarting ? 'Starting soundscape...' : undefined}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-2 shadow-md disabled:cursor-wait disabled:opacity-70 ${
              isPlaying
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-950/40'
                : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-950/40'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current translate-x-0.5" />
                <span>Play Soundscape</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
