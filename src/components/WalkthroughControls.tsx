import React from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Video,
  Download,
  Eye,
  Compass,
  Layout,
  Volume2,
  VolumeX,
  Sparkles,
  Info,
} from 'lucide-react';
import { CameraMode, ROOM_SCHEDULE, RoomScheduleItem } from '../types/architecture';

interface WalkthroughControlsProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  progress: number; // 0.0 to 1.0
  onSeek: (p: number) => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  cameraMode: CameraMode;
  onCameraModeChange: (mode: CameraMode) => void;
  activeRoom: string;
  caption: string;
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  isRecording: boolean;
  onStartRecording: () => void;
  onOpenAiCommentary: () => void;
  onOpenSpecsModal: () => void;
  onJumpToRoom: (room: RoomScheduleItem) => void;
}

export const WalkthroughControls: React.FC<WalkthroughControlsProps> = ({
  isPlaying,
  onTogglePlay,
  onReset,
  progress,
  onSeek,
  speed,
  onSpeedChange,
  cameraMode,
  onCameraModeChange,
  activeRoom,
  caption,
  isAudioEnabled,
  onToggleAudio,
  isRecording,
  onStartRecording,
  onOpenAiCommentary,
  onOpenSpecsModal,
  onJumpToRoom,
}) => {
  const formatTime = (p: number) => {
    const totalSeconds = 25;
    const currentSec = Math.round(p * totalSeconds);
    return `0:${currentSec < 10 ? '0' : ''}${currentSec} / 0:25`;
  };

  return (
    <div className="flex flex-col gap-3 w-full max-w-5xl mx-auto px-4">
      {/* Active Room Title & Live Walkthrough Caption Overlay */}
      <div className="flex items-center justify-between bg-stone-900/80 backdrop-blur-md border border-stone-700/80 rounded-xl px-5 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 font-bold text-xs border border-amber-500/30">
            FPS
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {activeRoom}
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-800 text-stone-300 font-mono">
                15'5" x 50' LINEAR
              </span>
            </div>
            <p className="text-sm font-medium text-stone-200 mt-0.5 max-w-xl truncate">
              {caption}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenAiCommentary}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Design Commentary</span>
          </button>
          <button
            onClick={onOpenSpecsModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition border border-stone-700"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Room Schedule</span>
          </button>
        </div>
      </div>

      {/* Main Walkthrough Video & Camera Control Deck */}
      <div className="bg-stone-900/90 backdrop-blur-md border border-stone-700 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
        {/* Row 1: Timeline Scrubber with Room Segment Indicators */}
        <div className="flex items-center gap-3">
          <button
            onClick={onTogglePlay}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 transition shadow-lg shrink-0"
            title={isPlaying ? 'Pause Walkthrough Video' : 'Play Walkthrough Video'}
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>

          <button
            onClick={onReset}
            className="flex items-center justify-center w-9 h-9 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 transition border border-stone-700 shrink-0"
            title="Replay from front porch"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Scrubber Bar */}
          <div className="flex-1 flex flex-col gap-1">
            <input
              type="range"
              min="0"
              max="1"
              step="0.001"
              value={progress}
              onChange={(e) => onSeek(parseFloat(e.target.value))}
              className="w-full h-2 bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            {/* Room Zone Indicators along timeline */}
            <div className="flex justify-between text-[10px] font-medium text-stone-400 px-1 select-none">
              <span onClick={() => onJumpToRoom(ROOM_SCHEDULE[0])} className="cursor-pointer hover:text-amber-400">
                Porch (0')
              </span>
              <span onClick={() => onJumpToRoom(ROOM_SCHEDULE[1])} className="cursor-pointer hover:text-amber-400">
                Living & Dining (4')
              </span>
              <span onClick={() => onJumpToRoom(ROOM_SCHEDULE[2])} className="cursor-pointer hover:text-amber-400">
                Kitchen & Stairs (24')
              </span>
              <span onClick={() => onJumpToRoom(ROOM_SCHEDULE[3])} className="cursor-pointer hover:text-amber-400">
                Parents Bedroom (37')
              </span>
            </div>
          </div>

          <div className="text-xs font-mono text-stone-300 w-24 text-right shrink-0">
            {formatTime(progress)}
          </div>
        </div>

        {/* Row 2: Camera Modes, Speed Selector, Audio & Video Record Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-stone-800">
          {/* Camera Mode Buttons */}
          <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800">
            <button
              onClick={() => onCameraModeChange('walkthrough')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                cameraMode === 'walkthrough'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
              title="Cinematic 25s walkthrough video mode"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Cinematic Video</span>
            </button>
            <button
              onClick={() => onCameraModeChange('first-person')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                cameraMode === 'first-person'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
              title="Free first-person walk (WASD/Arrows + Mouse)"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Free FPS Walk</span>
            </button>
            <button
              onClick={() => onCameraModeChange('orbit')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                cameraMode === 'orbit'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
              title="Interactive 3D orbit around house"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>3D Orbit</span>
            </button>
            <button
              onClick={() => onCameraModeChange('top-down')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                cameraMode === 'top-down'
                  ? 'bg-amber-500 text-stone-950 shadow'
                  : 'text-stone-300 hover:text-white hover:bg-stone-800'
              }`}
              title="Top-down architectural floor plan view"
            >
              <Layout className="w-3.5 h-3.5" />
              <span>Top-Down</span>
            </button>
          </div>

          {/* Speed & Video Recording / Audio Controls */}
          <div className="flex items-center gap-2">
            {/* Speed selection */}
            <div className="flex items-center bg-stone-950 rounded-lg p-0.5 border border-stone-800 text-xs font-medium">
              {[0.5, 1, 1.5, 2].map((s) => (
                <button
                  key={s}
                  onClick={() => onSpeedChange(s)}
                  className={`px-2 py-1 rounded transition ${
                    speed === s
                      ? 'bg-amber-500/20 text-amber-400 font-bold'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>

            {/* Audio Footstep/Acoustics toggle */}
            <button
              onClick={onToggleAudio}
              className={`p-2 rounded-lg border transition ${
                isAudioEnabled
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                  : 'bg-stone-800 border-stone-700 text-stone-400'
              }`}
              title={isAudioEnabled ? 'Mute ambient acoustics' : 'Enable ambient acoustics'}
            >
              {isAudioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* RECORD & EXPORT VIDEO (.webm) */}
            <button
              onClick={onStartRecording}
              disabled={isRecording}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-medium text-xs transition shadow-lg ${
                isRecording
                  ? 'bg-red-600 text-white animate-pulse cursor-wait'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white'
              }`}
              title="Record and download a 25-second HD WebM walkthrough video file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{isRecording ? 'Recording Video...' : 'Export Video (.webm)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
