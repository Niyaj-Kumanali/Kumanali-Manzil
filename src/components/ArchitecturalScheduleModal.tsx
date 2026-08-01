import React from 'react';
import { X, CheckCircle2, Ruler, Home, DoorOpen } from 'lucide-react';
import { ROOM_SCHEDULE, HOUSE_SPECS, RoomScheduleItem } from '../types/architecture';

interface ArchitecturalScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToRoom: (room: RoomScheduleItem) => void;
}

export const ArchitecturalScheduleModal: React.FC<ArchitecturalScheduleModalProps> = ({
  isOpen,
  onClose,
  onJumpToRoom,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-4">
      <div
        className="bg-stone-900 border border-stone-700 rounded-2xl w-full max-w-2xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-800 bg-stone-950">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-stone-100 uppercase tracking-wide">
              Architectural Room Schedule & Specs
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* House Geometry Overview */}
          <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                Overall Footprint
              </p>
              <p className="text-lg font-bold text-stone-100 mt-0.5">
                {HOUSE_SPECS.width}' - 5" Width × {HOUSE_SPECS.length}' - 0" Length
              </p>
              <p className="text-xs text-stone-400 mt-1">
                Single straight rectangular hallway residence (No curves or bends)
              </p>
            </div>
            <div className="flex gap-4 text-xs font-mono bg-stone-900 px-3 py-2 rounded-lg border border-stone-800">
              <div>
                <span className="text-stone-400">EXTERIOR WALL:</span>
                <span className="ml-1 text-stone-200 font-bold">9"</span>
              </div>
              <div>
                <span className="text-stone-400">INTERNAL WALL:</span>
                <span className="ml-1 text-stone-200 font-bold">4½"</span>
              </div>
            </div>
          </div>

          {/* Room Schedule List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-400">
              Room Schedule (South / Entrance to North / Rear)
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {ROOM_SCHEDULE.map((room, idx) => (
                <div
                  key={room.id}
                  onClick={() => {
                    onJumpToRoom(room);
                    onClose();
                  }}
                  className="group flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl bg-stone-800/60 hover:bg-stone-800 border border-stone-700/80 transition cursor-pointer gap-4"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-4 h-4 rounded-full mt-1 shrink-0"
                      style={{ backgroundColor: room.color }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-stone-100 group-hover:text-amber-400 transition">
                          {idx + 1}. {room.name}
                        </span>
                        <span className="text-xs font-mono px-2 py-0.5 rounded bg-stone-900 text-amber-300 font-semibold border border-stone-700">
                          {room.dimensions}
                        </span>
                      </div>
                      <p className="text-xs text-stone-300 mt-1">{room.description}</p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {room.features.map((f, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-stone-900 text-stone-300"
                          >
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button className="self-end sm:self-center shrink-0 px-3 py-1.5 rounded-lg bg-amber-500/10 group-hover:bg-amber-500 text-amber-400 group-hover:text-stone-950 font-medium text-xs transition border border-amber-500/30">
                    Jump to Room
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Linear Corridor Walkthrough note */}
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
            <p className="font-semibold mb-1">
              Linear Camera Trajectory Architecture
            </p>
            <p className="text-stone-300 leading-relaxed">
              The camera path moves straight down the central 4'6" aisle from the Porch entrance (0') through the Living Room (4'), past the Kitchen & Staircase (24'), into the Parents Bedroom (37'). The camera angle pans smoothly left and right to inspect rooms without curving the physical walking path.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
