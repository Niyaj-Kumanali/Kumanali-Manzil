import * as THREE from 'three';

// Material Palette: Warm beige, warm wood, off-white, and natural stone textures
export const HOUSE_MATERIALS = {
  // Exterior & Structure
  wallExterior: new THREE.MeshStandardMaterial({
    color: 0xeeeeec, // soft off-white plaster
    roughness: 0.85,
  }),
  wallInteriorBeige: new THREE.MeshStandardMaterial({
    color: 0xf5ebd8, // warm residential beige
    roughness: 0.8,
  }),
  floorWoodWarm: new THREE.MeshStandardMaterial({
    color: 0xd4a373, // oak wood flooring
    roughness: 0.65,
    metalness: 0.05,
  }),
  floorTilePorch: new THREE.MeshStandardMaterial({
    color: 0xcccccc, // outdoor stone porch tile
    roughness: 0.9,
  }),
  floorTileBath: new THREE.MeshStandardMaterial({
    color: 0xe0e5df, // clean bathroom tile
    roughness: 0.5,
  }),
  floorTileKitchen: new THREE.MeshStandardMaterial({
    color: 0xeae2d6, // light warm kitchen tile
    roughness: 0.6,
  }),

  // Furniture & Fixtures
  woodDark: new THREE.MeshStandardMaterial({
    color: 0x8b5a2b, // walnut wood for TV console, table, wardrobe
    roughness: 0.7,
  }),
  woodLight: new THREE.MeshStandardMaterial({
    color: 0xdeab73, // oak wood bed frame & stairs
    roughness: 0.65,
  }),
  fabricBeige: new THREE.MeshStandardMaterial({
    color: 0xeaddcf, // sofa upholstery
    roughness: 0.9,
  }),
  fabricWhiteBedding: new THREE.MeshStandardMaterial({
    color: 0xf9f9f9, // crisp white sheets & pillows
    roughness: 0.85,
  }),
  graniteCounter: new THREE.MeshStandardMaterial({
    color: 0x4f4a45, // dark speckled granite
    roughness: 0.35,
    metalness: 0.1,
  }),
  glassWindow: new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.4,
    roughness: 0.1,
    transmission: 0.9,
    ior: 1.5,
  }),
  windowFrameDark: new THREE.MeshStandardMaterial({
    color: 0x2b2b2b,
    roughness: 0.5,
  }),
  doorWood: new THREE.MeshStandardMaterial({
    color: 0xa06d3b,
    roughness: 0.7,
  }),
  metalChrome: new THREE.MeshStandardMaterial({
    color: 0xdedede,
    metalness: 0.8,
    roughness: 0.2,
  }),
  metalBlack: new THREE.MeshStandardMaterial({
    color: 0x1f1f1f,
    roughness: 0.4,
  }),
  tvScreen: new THREE.MeshStandardMaterial({
    color: 0x0f1118, // dark glossy screen
    roughness: 0.2,
    metalness: 0.3,
  }),
  plantGreen: new THREE.MeshStandardMaterial({
    color: 0x3a6b35,
    roughness: 0.8,
  }),
  lampGlow: new THREE.MeshBasicMaterial({
    color: 0xffebd6,
  }),
};
