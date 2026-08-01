import React, { useState, useCallback } from 'react';
import { ThreeCanvas } from './components/ThreeCanvas';
import { WalkthroughControls } from './components/WalkthroughControls';
import { MiniMapFloorPlan } from './components/MiniMapFloorPlan';
import { ArchitecturalScheduleModal } from './components/ArchitecturalScheduleModal';
import { AiCommentaryModal } from './components/AiCommentaryModal';
import { CameraMode, ROOM_SCHEDULE, RoomScheduleItem } from './types/architecture';
import { acousticEngine } from './utils/audioEffects';
import { Home, Sparkles, Ruler, ShieldCheck, Download } from 'lucide-react';

export default function App() {
  // Walkthrough animation progress (0.0 to 1.0 = 25 seconds)
  const [progress, setProgress] = useState<number>(0.0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speed, setSpeed] = useState<number>(1);
  const [cameraMode, setCameraMode] = useState<CameraMode>('walkthrough');

  // Active room and caption state
  const [activeRoomName, setActiveRoomName] = useState<string>('Porch');
  const [activeCaption, setActiveCaption] = useState<string>(
    'Approaching the 15.5 ft wide x 50 ft deep straight-line residence front porch'
  );

  // Live camera telemetry for radar minimap
  const [cameraZ, setCameraZ] = useState<number>(0);
  const [cameraX, setCameraX] = useState<number>(0);
  const [cameraAngle, setCameraAngle] = useState<number>(0);

  // Audio & recording toggles
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);

  // Modals state
  const [isSpecsOpen, setIsSpecsOpen] = useState<boolean>(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState<boolean>(false);
  const [minimapExpanded, setMinimapExpanded] = useState<boolean>(false);

  // Handle walkthrough timeline progression from ThreeCanvas loop
  const handleProgressUpdate = useCallback(
    (p: number, roomName: string, caption: string) => {
      setProgress(p);
      if (roomName !== activeRoomName) {
        setActiveRoomName(roomName);
      }
      setActiveCaption(caption);

      // Trigger ambient footsteps when audio enabled
      if (isAudioEnabled) {
        if (p < 0.15) {
          acousticEngine.triggerFootstep('porch');
        } else if (p > 0.48 && p < 0.74) {
          acousticEngine.triggerFootstep('tile');
        } else {
          acousticEngine.triggerFootstep('wood');
        }
      }
    },
    [activeRoomName, isAudioEnabled]
  );

  const handleCameraStateUpdate = useCallback((z: number, x: number, angle: number) => {
    setCameraZ(z);
    setCameraX(x);
    setCameraAngle(angle);
  }, []);

  const handleTogglePlay = () => {
    setIsPlaying((prev) => !prev);
    if (cameraMode !== 'walkthrough') {
      setCameraMode('walkthrough');
    }
  };

  const handleReset = () => {
    setProgress(0.0);
    setIsPlaying(true);
    setCameraMode('walkthrough');
    setActiveRoomName('Porch');
    setActiveCaption('Approaching the 15.5 ft wide x 50 ft deep straight-line residence front porch');
  };

  const handleSeek = (p: number) => {
    setProgress(p);
    setIsPlaying(false);
    if (cameraMode !== 'walkthrough') {
      setCameraMode('walkthrough');
    }
  };

  const handleToggleAudio = () => {
    const nextState = !isAudioEnabled;
    setIsAudioEnabled(nextState);
    acousticEngine.setEnabled(nextState);
  };

  const handleJumpToRoom = (room: RoomScheduleItem) => {
    // Convert room startZ (in ft) to normalized progress (0 to 50 ft -> ~0.0 to 1.0)
    let targetP = 0;
    if (room.id === 'porch') targetP = 0.02;
    else if (room.id === 'living') targetP = 0.25;
    else if (room.id === 'kitchen-staircase') targetP = 0.6;
    else if (room.id === 'bedroom') targetP = 0.86;

    setProgress(targetP);
    setActiveRoomName(room.name);
    setCameraMode('walkthrough');
    setIsPlaying(true);
  };

  return (
    <div className="flex flex-col h-screen w-full bg-stone-950 text-stone-100 overflow-hidden font-sans select-none">
      {/* Top Header Bar */}
      <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-stone-900/90 border-b border-stone-800 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm sm:text-base font-bold text-stone-100 tracking-tight">
                15'5" × 50' LINEAR RESIDENTIAL ARCHITECTURAL TOUR
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                STRAIGHT-LINE SEQUENCE
              </span>
            </div>
            <p className="text-xs text-stone-400 truncate max-w-xl">
              Porch (4') → Living Room (20') → Kitchen & Staircase (13') → Parents Bedroom (13')
            </p>
          </div>
        </div>

        {/* Quick actions header */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSpecsOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition border border-stone-700"
          >
            <Ruler className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Room Schedule</span>
          </button>

          <button
            onClick={() => setIsAiModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium transition shadow-md"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">AI Design Studio</span>
          </button>
        </div>
      </header>

      {/* Main 3D Architectural Viewport */}
      <main className="relative flex-1 w-full overflow-hidden bg-stone-950">
        {/* Three.js Canvas */}
        <ThreeCanvas
          cameraMode={cameraMode}
          progress={progress}
          onProgressUpdate={handleProgressUpdate}
          isPlaying={isPlaying}
          speed={speed}
          onCameraStateUpdate={handleCameraStateUpdate}
          isRecording={isRecording}
          onRecordingComplete={() => setIsRecording(false)}
        />

        {/* Synchronized 2D Blueprint Minimap in Top-Right Corner */}
        <div className="absolute top-4 right-4 z-30 pointer-events-auto">
          <MiniMapFloorPlan
            currentZ={cameraZ}
            currentX={cameraX}
            lookAngle={cameraAngle}
            activeRoom={activeRoomName}
            onJumpToRoom={handleJumpToRoom}
            isExpanded={minimapExpanded}
            onToggleExpand={() => setMinimapExpanded((e) => !e)}
          />
        </div>

        {/* Floating Walkthrough & Video Recording Controls Bar at Bottom */}
        <div className="absolute bottom-4 left-0 right-0 z-30 pointer-events-auto">
          <WalkthroughControls
            isPlaying={isPlaying}
            onTogglePlay={handleTogglePlay}
            onReset={handleReset}
            progress={progress}
            onSeek={handleSeek}
            speed={speed}
            onSpeedChange={setSpeed}
            cameraMode={cameraMode}
            onCameraModeChange={setCameraMode}
            activeRoom={activeRoomName}
            caption={activeCaption}
            isAudioEnabled={isAudioEnabled}
            onToggleAudio={handleToggleAudio}
            isRecording={isRecording}
            onStartRecording={() => {
              setIsRecording(true);
              setProgress(0.0);
              setIsPlaying(true);
              setCameraMode('walkthrough');
            }}
            onOpenAiCommentary={() => setIsAiModalOpen(true)}
            onOpenSpecsModal={() => setIsSpecsOpen(true)}
            onJumpToRoom={handleJumpToRoom}
          />
        </div>
      </main>

      {/* Architectural Room Schedule Modal */}
      <ArchitecturalScheduleModal
        isOpen={isSpecsOpen}
        onClose={() => setIsSpecsOpen(false)}
        onJumpToRoom={handleJumpToRoom}
      />

      {/* AI Architectural Commentary & Video Prompt Modal */}
      <AiCommentaryModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        currentRoomName={activeRoomName}
      />
    </div>
  );
}
