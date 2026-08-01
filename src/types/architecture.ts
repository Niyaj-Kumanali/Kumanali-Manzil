export type CameraMode = 'walkthrough' | 'first-person' | 'orbit' | 'top-down';

export interface RoomScheduleItem {
  id: string;
  name: string;
  dimensions: string;
  startZ: number; // in feet (from porch Z=0 to rear Z=50)
  endZ: number;   // in feet
  color: string;  // accent color for UI
  description: string;
  features: string[];
}

export interface WalkthroughWaypoint {
  time: number;       // normalized 0.0 to 1.0 (for a 25-second walkthrough)
  position: [number, number, number]; // [x, y, z] in feet
  target: [number, number, number];   // where camera looks [x, y, z]
  roomName: string;
  caption: string;
}

export interface HouseDimensions {
  width: number;       // 15.5 ft
  length: number;      // 50.0 ft
  ceilingHeight: number; // 9.5 ft
  porchDepth: number;  // 4.0 ft
  livingDepth: number; // 20.0 ft
  kitchenDepth: number;// 13.0 ft
  bedroomDepth: number;// 13.0 ft
}

export const HOUSE_SPECS: HouseDimensions = {
  width: 15.5,
  length: 50.0,
  ceilingHeight: 9.5,
  porchDepth: 4.0,
  livingDepth: 20.0,
  kitchenDepth: 13.0,
  bedroomDepth: 13.0,
};

export const ROOM_SCHEDULE: RoomScheduleItem[] = [
  {
    id: 'porch',
    name: 'Porch',
    dimensions: "15'-5\" x 4'-0\"",
    startZ: 0,
    endZ: 4.0,
    color: '#D4A373',
    description: 'Front entrance porch with 7\' window and 5\' wide main door under overhang.',
    features: ['Main Entry Door (5\'-0")', 'Front Window (7\'-0")', 'Covered Porch Area'],
  },
  {
    id: 'living',
    name: 'Living Room & Dining',
    dimensions: "15'-5\" x 20'-0\"",
    startZ: 4.0,
    endZ: 24.0,
    color: '#CCD5AE',
    description: 'Spacious open-plan living area with L-shaped sectional sofa, wood TV console, and 6-seater dining table.',
    features: ['L-Shaped Beige Sectional', 'Wood Coffee Table', 'Mounted Flat TV & Console', '6-Seater Dining Table'],
  },
  {
    id: 'kitchen-staircase',
    name: 'Kitchen, Staircase & Bath',
    dimensions: "15'-5\" x 13'-0\" (Aisle: 4'-6\")",
    startZ: 24.0,
    endZ: 37.0,
    color: '#E9EDC9',
    description: 'Left: Kitchen with hob & pantry. Right: Staircase up & Bathroom with shower.',
    features: ['Granite Counter & Gas Hob', 'Overhead Cabinets & Fridge', 'Architectural Wooden Staircase', 'Toilet & Shower Enclosure'],
  },
  {
    id: 'bedroom',
    name: 'Bedroom (Parents)',
    dimensions: "15'-5\" x 13'-0\"",
    startZ: 37.0,
    endZ: 50.0,
    color: '#FAEDCD',
    description: 'Primary bedroom at rear with double bed, bedside lamps, 3\' window, and 2\' deep wardrobe.',
    features: ['Double Bed with Wood Headboard', 'Bedside Tables & Warm Lamps', 'Rear Side Window (3\'-0")', 'Full-Height Wardrobe (2\'-0" deep)'],
  },
];

// 25-second continuous cinematic walkthrough along a STRAIGHT linear walking path
// The camera position moves in a straight line down X ≈ 0 to -0.5, Z from -2.0 to 45.0
// Only the camera target angles slightly left/right to inspect rooms as requested by the user
export const WALKTHROUGH_WAYPOINTS: WalkthroughWaypoint[] = [
  {
    time: 0.0,
    position: [0, 5.5, -3.0],
    target: [0, 5.0, 10.0],
    roomName: 'Porch',
    caption: 'Approaching the 15.5 ft wide x 50 ft deep straight-line residence front porch',
  },
  {
    time: 0.1,
    position: [0, 5.5, 2.0],
    target: [0, 5.0, 14.0],
    roomName: 'Porch',
    caption: 'Entering through the 5\' wide main door into the open Living Room',
  },
  {
    time: 0.22,
    position: [-0.3, 5.5, 8.0],
    target: [-3.5, 4.5, 13.0],
    roomName: 'Living Room',
    caption: 'Left view: L-shaped beige sectional sofa & wood coffee table',
  },
  {
    time: 0.35,
    position: [-0.4, 5.5, 14.0],
    target: [4.5, 5.0, 17.0],
    roomName: 'Living Room',
    caption: 'Right view: Sleek wall-mounted TV console unit with warm ambient wood tones',
  },
  {
    time: 0.48,
    position: [-0.4, 5.5, 20.0],
    target: [-2.0, 4.5, 25.0],
    roomName: 'Living Room & Dining',
    caption: 'Passing the 6-seater wooden dining table toward the center 4\'6" clear aisle',
  },
  {
    time: 0.62,
    position: [-0.4, 5.5, 27.0],
    target: [-5.0, 4.5, 29.0],
    roomName: 'Kitchen & Staircase',
    caption: 'Left view: Granite kitchen counter with gas hob, sink, and wood cabinetry',
  },
  {
    time: 0.74,
    position: [-0.4, 5.5, 33.0],
    target: [5.0, 5.0, 34.0],
    roomName: 'Staircase & Bath',
    caption: 'Right view: Architectural wooden staircase and bathroom entrance',
  },
  {
    time: 0.86,
    position: [-0.5, 5.5, 39.0],
    target: [-3.5, 4.5, 43.0],
    roomName: 'Bedroom (Parents)',
    caption: 'Entering the rear 15\'5" x 13\'0" parents bedroom with double bed & side window',
  },
  {
    time: 1.0,
    position: [-0.5, 5.5, 45.0],
    target: [4.0, 5.0, 47.0],
    roomName: 'Bedroom (Parents)',
    caption: 'Looking across the double bed toward the 2\' deep wooden wardrobe along the right wall',
  },
];
