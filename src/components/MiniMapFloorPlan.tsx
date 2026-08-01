import React from 'react';
import { ROOM_SCHEDULE, RoomScheduleItem } from '../types/architecture';

interface MiniMapFloorPlanProps {
  currentZ: number;       // Camera Z position in feet (0 to 50)
  currentX: number;       // Camera X position in feet (-7.75 to +7.75)
  lookAngle: number;      // Camera look direction in radians
  activeRoom: string;     // Currently highlighted room name
  onJumpToRoom?: (room: RoomScheduleItem) => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

export const MiniMapFloorPlan: React.FC<MiniMapFloorPlanProps> = ({
  currentZ,
  currentX,
  lookAngle,
  activeRoom,
  onJumpToRoom,
  isExpanded = false,
  onToggleExpand,
}) => {
  // Convert house coordinates (15.5 x 50) to SVG canvas coordinates
  // Width 155, height 500 (1 unit = 10 px)
  const svgWidth = 155;
  const svgHeight = 500;

  // Map camera position (X from -7.75 to +7.75, Z from 0 to 50) to SVG coordinates
  const dotX = ((currentX + 7.75) / 15.5) * svgWidth;
  const dotY = (currentZ / 50.0) * svgHeight;

  // Calculate view cone points based on lookAngle
  const coneLen = 35;
  const angleSpread = 0.5; // radians (~28 deg spread)
  const coneLeftX = dotX + Math.sin(lookAngle - angleSpread) * coneLen;
  const coneLeftY = dotY + Math.cos(lookAngle - angleSpread) * coneLen;
  const coneRightX = dotX + Math.sin(lookAngle + angleSpread) * coneLen;
  const coneRightY = dotY + Math.cos(lookAngle + angleSpread) * coneLen;

  return (
    <div
      className={`bg-stone-900/90 backdrop-blur-md border border-stone-700/80 rounded-xl shadow-2xl overflow-hidden transition-all duration-300 ${
        isExpanded ? 'w-80 h-[520px]' : 'w-56 h-80'
      }`}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-stone-800/80 border-b border-stone-700 text-xs text-stone-200">
        <div className="flex items-center gap-1.5 font-semibold tracking-wide">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          <span>LIVE FLOOR PLAN (15'5" x 50')</span>
        </div>
        {onToggleExpand && (
          <button
            onClick={onToggleExpand}
            className="text-stone-400 hover:text-stone-100 transition-colors px-1"
            title={isExpanded ? 'Minimize' : 'Expand Floor Plan'}
          >
            {isExpanded ? 'Shrink' : 'Expand'}
          </button>
        )}
      </div>

      <div className="p-3 flex flex-col items-center justify-between h-[calc(100%-36px)]">
        {/* SVG Architectural Blueprint Minimap */}
        <div className="relative w-full flex-1 flex items-center justify-center">
          <svg
            viewBox="0 0 165 510"
            className="w-auto h-full max-h-[380px] drop-shadow-md bg-[#faf7f0] rounded border-2 border-stone-700/60"
            style={{ fontFamily: 'sans-serif' }}
          >
            {/* House Outline (15.5 x 50) */}
            <rect
              x="5"
              y="5"
              width={svgWidth}
              height={svgHeight}
              fill="#faf7f0"
              stroke="#2d2a26"
              strokeWidth="4"
            />

            {/* Render Each Room Schedule Zone */}
            {ROOM_SCHEDULE.map((room) => {
              const yTop = (room.startZ / 50.0) * svgHeight + 5;
              const yHeight = ((room.endZ - room.startZ) / 50.0) * svgHeight;
              const isSelected = activeRoom.toLowerCase().includes(room.id);

              return (
                <g
                  key={room.id}
                  onClick={() => onJumpToRoom && onJumpToRoom(room)}
                  className="cursor-pointer group"
                >
                  <rect
                    x="5"
                    y={yTop}
                    width={svgWidth}
                    height={yHeight}
                    fill={room.color}
                    fillOpacity={isSelected ? 0.45 : 0.2}
                    stroke="#2d2a26"
                    strokeWidth="1.5"
                    strokeDasharray={room.id === 'porch' ? '2 2' : undefined}
                    className="transition-all duration-200 hover:fill-opacity-50"
                  />
                  <text
                    x={svgWidth / 2 + 5}
                    y={yTop + yHeight / 2 - 4}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="bold"
                    fill="#3d3a36"
                    className="select-none pointer-events-none"
                  >
                    {room.name.toUpperCase()}
                  </text>
                  <text
                    x={svgWidth / 2 + 5}
                    y={yTop + yHeight / 2 + 8}
                    textAnchor="middle"
                    fontSize="7"
                    fill="#666"
                    className="select-none pointer-events-none"
                  >
                    {room.dimensions}
                  </text>
                </g>
              );
            })}

            {/* Key Interior Partition Walls matching straight hallway plan */}
            {/* Living Room to Kitchen partition at Z = 24 (y = 245), leaving clear aisle in center */}
            <line x1="5" y1="245" x2="55" y2="245" stroke="#2d2a26" strokeWidth="3" />
            <line x1="105" y1="245" x2="160" y2="245" stroke="#2d2a26" strokeWidth="3" />

            {/* Staircase to Toilet partition at Z = 32.5 (y = 330) on right side */}
            <line x1="105" y1="330" x2="160" y2="330" stroke="#2d2a26" strokeWidth="2" />

            {/* Kitchen/Stairs to Bedroom partition at Z = 37 (y = 375), door in center */}
            <line x1="5" y1="375" x2="55" y2="375" stroke="#2d2a26" strokeWidth="3" />
            <line x1="105" y1="375" x2="160" y2="375" stroke="#2d2a26" strokeWidth="3" />

            {/* Main Entrance Door arc indicator at Porch Z = 4 (y = 45) */}
            <path d="M 100 45 A 35 35 0 0 1 135 80" fill="none" stroke="#a06d3b" strokeWidth="1.5" />

            {/* CAMERA FIELD OF VIEW CONE */}
            <polygon
              points={`${dotX + 5},${dotY + 5} ${coneLeftX + 5},${coneLeftY + 5} ${coneRightX + 5},${coneRightY + 5}`}
              fill="rgba(245, 158, 11, 0.25)"
              stroke="rgba(245, 158, 11, 0.8)"
              strokeWidth="1"
            />

            {/* LIVE CAMERA POSITION DOT */}
            <circle
              cx={dotX + 5}
              cy={dotY + 5}
              r="5"
              fill="#f59e0b"
              stroke="#ffffff"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Current Zone Tag */}
        <div className="w-full mt-2 py-1 px-2.5 bg-stone-800/90 rounded-lg text-center border border-stone-700">
          <p className="text-[10px] text-stone-400 uppercase tracking-wider">CURRENT ZONE</p>
          <p className="text-xs font-semibold text-amber-400 truncate">{activeRoom}</p>
        </div>
      </div>
    </div>
  );
};
