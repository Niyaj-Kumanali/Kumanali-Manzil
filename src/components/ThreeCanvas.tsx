import React, { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { HouseModel } from '../three/HouseModel';
import { walkthroughPath } from '../utils/cameraPath';
import { CameraMode } from '../types/architecture';

interface ThreeCanvasProps {
  cameraMode: CameraMode;
  progress: number;
  onProgressUpdate: (p: number, roomName: string, caption: string) => void;
  isPlaying: boolean;
  speed: number;
  onCameraStateUpdate: (z: number, x: number, angle: number) => void;
  isRecording: boolean;
  onRecordingComplete: () => void;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  cameraMode,
  progress,
  onProgressUpdate,
  isPlaying,
  speed,
  onCameraStateUpdate,
  isRecording,
  onRecordingComplete,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const houseModelRef = useRef<HouseModel | null>(null);

  // Animation and state refs
  const progressRef = useRef<number>(progress);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const speedRef = useRef<number>(speed);
  const modeRef = useRef<CameraMode>(cameraMode);
  const lastTimeRef = useRef<number>(0);

  // FPS manual walk state
  const keysPressedRef = useRef<{ [key: string]: boolean }>({});
  const fpsPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 5.5, -2));
  const fpsYawRef = useRef<number>(0);
  const fpsPitchRef = useRef<number>(0);

  // Orbit control state
  const isDraggingRef = useRef<boolean>(false);
  const orbitAngleRef = useRef<number>(Math.PI / 6);
  const orbitHeightRef = useRef<number>(20);
  const prevMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Video recording refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Synchronize prop updates to refs
  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    modeRef.current = cameraMode;
    // When switching back to walkthrough mode, align camera to path
    if (cameraMode === 'walkthrough' && cameraRef.current) {
      const { position, target } = walkthroughPath.getStateAtProgress(progressRef.current);
      cameraRef.current.position.copy(position);
      cameraRef.current.lookAt(target);
    }
  }, [cameraMode]);

  // Handle video recording start/complete
  useEffect(() => {
    if (isRecording && rendererRef.current && !mediaRecorderRef.current) {
      const canvas = rendererRef.current.domElement;
      const stream = canvas.captureStream(30); // 30 fps
      recordedChunksRef.current = [];

      try {
        const recorder = new MediaRecorder(stream, {
          mimeType: 'video/webm; codecs=vp9',
        });
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            recordedChunksRef.current.push(event.data);
          }
        };
        recorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.download = 'Walkthrough_15x50_Linear_Residence.webm';
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 100);
          mediaRecorderRef.current = null;
          onRecordingComplete();
        };

        recorder.start();
        mediaRecorderRef.current = recorder;
      } catch (err) {
        console.error('MediaRecorder error:', err);
        onRecordingComplete();
      }
    } else if (!isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
    }
  }, [isRecording, onRecordingComplete]);

  // Initialize Three.js Scene
  useEffect(() => {
    if (!mountRef.current) return;
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x191817);
    scene.fog = new THREE.FogExp2(0x191817, 0.012);
    sceneRef.current = scene;

    // 2. Camera (24mm cinematic residential wide angle -> fov = 65)
    const camera = new THREE.PerspectiveCamera(65, width / height, 0.1, 1000);
    cameraRef.current = camera;

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 4. Build Procedural Residential House (15.5 x 50 ft straight-line corridor)
    const house = new HouseModel();
    scene.add(house.group);
    houseModelRef.current = house;

    // 5. Setup initial camera position
    const { position, target } = walkthroughPath.getStateAtProgress(progressRef.current);
    camera.position.copy(position);
    camera.lookAt(target);

    // 6. Keyboard FPS listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressedRef.current[e.code] = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current[e.code] = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // 7. Mouse drag listener for orbit/look
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };
    };
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - prevMouseRef.current.x;
      const dy = e.clientY - prevMouseRef.current.y;
      prevMouseRef.current = { x: e.clientX, y: e.clientY };

      if (modeRef.current === 'orbit') {
        orbitAngleRef.current += dx * 0.01;
        orbitHeightRef.current = Math.max(5, Math.min(45, orbitHeightRef.current - dy * 0.1));
      } else if (modeRef.current === 'first-person') {
        fpsYawRef.current -= dx * 0.005;
        fpsPitchRef.current = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, fpsPitchRef.current - dy * 0.005));
      }
    };
    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    // 8. Resize observer
    const handleResize = () => {
      if (!mountRef.current || !rendererRef.current || !cameraRef.current) return;
      const w = mountRef.current.clientWidth;
      const h = mountRef.current.clientHeight;
      cameraRef.current.aspect = w / h;
      cameraRef.current.updateProjectionMatrix();
      rendererRef.current.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(mountRef.current);

    // 9. Render loop
    let animationFrameId: number;
    const animate = (timestamp: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.1); // seconds
      lastTimeRef.current = timestamp;

      // UPDATE CAMERA BASED ON MODE
      const mode = modeRef.current;
      if (mode === 'walkthrough') {
        // Automatic linear walkthrough (25 seconds total for progress 0 to 1)
        if (isPlayingRef.current) {
          const deltaProgress = (dt / 25.0) * speedRef.current;
          const nextP = (progressRef.current + deltaProgress) % 1.0;
          progressRef.current = nextP;

          const state = walkthroughPath.getStateAtProgress(nextP);
          camera.position.copy(state.position);
          camera.lookAt(state.target);

          onProgressUpdate(nextP, state.roomName, state.caption);

          // Update radar minimap
          const lookDir = new THREE.Vector3();
          camera.getWorldDirection(lookDir);
          const angle = Math.atan2(lookDir.x, lookDir.z);
          onCameraStateUpdate(state.position.z, state.position.x, angle);
        } else {
          // Even when paused, align to current progress bar scrub
          const state = walkthroughPath.getStateAtProgress(progressRef.current);
          camera.position.copy(state.position);
          camera.lookAt(state.target);

          const lookDir = new THREE.Vector3();
          camera.getWorldDirection(lookDir);
          const angle = Math.atan2(lookDir.x, lookDir.z);
          onCameraStateUpdate(state.position.z, state.position.x, angle);
        }
      } else if (mode === 'first-person') {
        // FPS Keyboard controls
        const moveSpeed = 10.0 * dt; // ft/sec
        const forward = new THREE.Vector3(Math.sin(fpsYawRef.current), 0, Math.cos(fpsYawRef.current));
        const right = new THREE.Vector3(Math.cos(fpsYawRef.current), 0, -Math.sin(fpsYawRef.current));

        if (keysPressedRef.current['KeyW'] || keysPressedRef.current['ArrowUp']) {
          fpsPosRef.current.addScaledVector(forward, moveSpeed);
        }
        if (keysPressedRef.current['KeyS'] || keysPressedRef.current['ArrowDown']) {
          fpsPosRef.current.addScaledVector(forward, -moveSpeed);
        }
        if (keysPressedRef.current['KeyA'] || keysPressedRef.current['ArrowLeft']) {
          fpsPosRef.current.addScaledVector(right, -moveSpeed);
        }
        if (keysPressedRef.current['KeyD'] || keysPressedRef.current['ArrowRight']) {
          fpsPosRef.current.addScaledVector(right, moveSpeed);
        }

        // Clamp inside 15.5 x 50 house walls
        fpsPosRef.current.x = Math.max(-6.8, Math.min(6.8, fpsPosRef.current.x));
        fpsPosRef.current.z = Math.max(-3.0, Math.min(48.0, fpsPosRef.current.z));

        camera.position.copy(fpsPosRef.current);
        const lookTarget = fpsPosRef.current.clone().add(
          new THREE.Vector3(
            Math.sin(fpsYawRef.current) * Math.cos(fpsPitchRef.current),
            Math.sin(fpsPitchRef.current),
            Math.cos(fpsYawRef.current) * Math.cos(fpsPitchRef.current)
          )
        );
        camera.lookAt(lookTarget);

        onCameraStateUpdate(fpsPosRef.current.z, fpsPosRef.current.x, fpsYawRef.current);
      } else if (mode === 'orbit') {
        // Orbit around house center (Z = 25)
        const radius = 35;
        const cx = Math.sin(orbitAngleRef.current) * radius;
        const cz = 25 + Math.cos(orbitAngleRef.current) * radius;
        camera.position.set(cx, orbitHeightRef.current, cz);
        camera.lookAt(0, 4.0, 25);
        onCameraStateUpdate(25, cx, orbitAngleRef.current);
      } else if (mode === 'top-down') {
        // Top-down architectural plan view
        camera.position.set(0, 48, 25);
        camera.lookAt(0, 0, 25);
        camera.up.set(0, 0, -1); // North (rear bedroom) pointing UP on screen
        onCameraStateUpdate(25, 0, 0);
      }

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      domElement.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      resizeObserver.disconnect();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full relative cursor-grab active:cursor-grabbing overflow-hidden bg-stone-950"
    >
      {/* On-screen control tip for manual FPS mode */}
      {cameraMode === 'first-person' && (
        <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur border border-stone-700 text-stone-300 px-3 py-1.5 rounded-lg text-xs font-mono pointer-events-none shadow-lg">
          FPS Walk: Use <span className="text-amber-400 font-bold">WASD / Arrows</span> to move, <span className="text-amber-400 font-bold">Click + Drag</span> to look around
        </div>
      )}

      {cameraMode === 'orbit' && (
        <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur border border-stone-700 text-stone-300 px-3 py-1.5 rounded-lg text-xs font-mono pointer-events-none shadow-lg">
          3D Orbit: <span className="text-amber-400 font-bold">Click + Drag</span> to rotate around the 15'5" x 50' residence
        </div>
      )}
    </div>
  );
};
