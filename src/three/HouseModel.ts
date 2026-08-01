import * as THREE from 'three';
import { HOUSE_MATERIALS } from './materials';

export class HouseModel {
  public group: THREE.Group;
  private lights: THREE.Light[] = [];

  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'ResidentialHouse_15x50';

    this.buildFloors();
    this.buildWallsAndDoors();
    this.buildPorch();
    this.buildLivingAndDining();
    this.buildKitchen();
    this.buildStaircaseAndBath();
    this.buildBedroom();
    this.buildLighting();
  }

  private buildFloors(): void {
    // 1. Porch floor (0 to 4 ft)
    const porchFloor = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.4, 4.0),
      HOUSE_MATERIALS.floorTilePorch
    );
    porchFloor.position.set(0, -0.2, 2.0);
    porchFloor.receiveShadow = true;
    this.group.add(porchFloor);

    // 2. Living Room & Dining floor (4 to 24 ft)
    const livingFloor = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.4, 20.0),
      HOUSE_MATERIALS.floorWoodWarm
    );
    livingFloor.position.set(0, -0.2, 14.0);
    livingFloor.receiveShadow = true;
    this.group.add(livingFloor);

    // 3. Kitchen floor (X < -1, Z: 24 to 37 ft)
    const kitchenFloor = new THREE.Mesh(
      new THREE.BoxGeometry(6.75, 0.4, 13.0),
      HOUSE_MATERIALS.floorTileKitchen
    );
    kitchenFloor.position.set(-4.375, -0.2, 30.5);
    kitchenFloor.receiveShadow = true;
    this.group.add(kitchenFloor);

    // 4. Center Aisle floor (X: -1 to +2, Z: 24 to 37 ft) - warm wood continuing
    const aisleFloor = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 0.4, 13.0),
      HOUSE_MATERIALS.floorWoodWarm
    );
    aisleFloor.position.set(0, -0.2, 30.5);
    aisleFloor.receiveShadow = true;
    this.group.add(aisleFloor);

    // 5. Staircase & Bathroom floor (X > +1.25, Z: 24 to 37 ft)
    const bathFloor = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.4, 13.0),
      HOUSE_MATERIALS.floorTileBath
    );
    bathFloor.position.set(4.5, -0.2, 30.5);
    bathFloor.receiveShadow = true;
    this.group.add(bathFloor);

    // 6. Parents Bedroom floor (37 to 50 ft)
    const bedFloor = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.4, 13.0),
      HOUSE_MATERIALS.floorWoodWarm
    );
    bedFloor.position.set(0, -0.2, 43.5);
    bedFloor.receiveShadow = true;
    this.group.add(bedFloor);

    // Ceiling across entire house (height 9.5 ft)
    const ceiling = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.3, 50.0),
      HOUSE_MATERIALS.wallExterior
    );
    ceiling.position.set(0, 9.65, 25.0);
    this.group.add(ceiling);
  }

  private buildWallsAndDoors(): void {
    const wallThick = 0.75; // 9 inches
    const height = 9.5;

    // --- EXTERIOR WALLS (STRAIGHT RECTANGLE 15.5 x 50) ---
    // Left Exterior Wall (X = -7.75) - continuous from Z=0 to Z=50 except porch window & bedroom window
    // Part 1: Porch to Living (Z = 0 to 40)
    const leftWall1 = new THREE.Mesh(
      new THREE.BoxGeometry(wallThick, height, 40),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    leftWall1.position.set(-7.75, height / 2, 20);
    this.group.add(leftWall1);

    // Left bedroom window frame area (Z = 40 to 43 is window)
    const windowGlass = new THREE.Mesh(
      new THREE.BoxGeometry(wallThick * 0.5, 5, 3),
      HOUSE_MATERIALS.glassWindow
    );
    windowGlass.position.set(-7.75, 5.5, 41.5);
    this.group.add(windowGlass);

    // Left Wall Part 2 (Z = 43 to 50)
    const leftWall2 = new THREE.Mesh(
      new THREE.BoxGeometry(wallThick, height, 7),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    leftWall2.position.set(-7.75, height / 2, 46.5);
    this.group.add(leftWall2);

    // Right Exterior Wall (X = +7.75) - continuous straight wall Z = 0 to 50
    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallThick, height, 50),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    rightWall.position.set(7.75, height / 2, 25);
    this.group.add(rightWall);

    // Back Exterior Wall (Z = 50)
    const backWall = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, height, wallThick),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    backWall.position.set(0, height / 2, 50);
    this.group.add(backWall);

    // --- INTERIOR PARTITION WALLS ---
    // 1. Porch to Living Wall at Z = 4.0
    // Left side window 7' wide (X: -7.0 to 0.0), Right side Main Door 5' wide (X: 0.5 to 5.5)
    const porchWallLeft = new THREE.Mesh(
      new THREE.BoxGeometry(3, height, wallThick),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    porchWallLeft.position.set(-6.25, height / 2, 4);
    this.group.add(porchWallLeft);

    // Porch Window Glass
    const porchWindow = new THREE.Mesh(
      new THREE.BoxGeometry(7, 5, wallThick * 0.5),
      HOUSE_MATERIALS.glassWindow
    );
    porchWindow.position.set(-3.0, 5, 4);
    this.group.add(porchWindow);

    const porchWallRight = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, height, wallThick),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    porchWallRight.position.set(6.5, height / 2, 4);
    this.group.add(porchWallRight);

    // Main Door Frame (Open door leaf swung inside living room)
    const mainDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 7.5, 4.5),
      HOUSE_MATERIALS.doorWood
    );
    mainDoorLeaf.position.set(5.2, 3.75, 6.2);
    mainDoorLeaf.rotation.y = Math.PI / 6;
    this.group.add(mainDoorLeaf);

    // 2. Living to Kitchen/Staircase partition wall at Z = 24.0
    // Leaving center clear aisle (X = -2 to +2 open)
    const wallLivingKitchen = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, height, wallThick * 0.6),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    wallLivingKitchen.position.set(-5.0, height / 2, 24);
    this.group.add(wallLivingKitchen);

    const wallLivingStairs = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, height, wallThick * 0.6),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    wallLivingStairs.position.set(5.0, height / 2, 24);
    this.group.add(wallLivingStairs);

    // 3. Staircase to Toilet/Bath partition wall at Z = 32.5 (Right side)
    const wallStairsBath = new THREE.Mesh(
      new THREE.BoxGeometry(6, height, wallThick * 0.6),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    wallStairsBath.position.set(4.5, height / 2, 32.5);
    this.group.add(wallStairsBath);

    // 4. Kitchen/Staircase to Bedroom partition wall at Z = 37.0
    // Bedroom door in center aisle (X: -1 to +2 open)
    const wallBedLeft = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, height, wallThick * 0.6),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    wallBedLeft.position.set(-5.0, height / 2, 37);
    this.group.add(wallBedLeft);

    const wallBedRight = new THREE.Mesh(
      new THREE.BoxGeometry(5.5, height, wallThick * 0.6),
      HOUSE_MATERIALS.wallInteriorBeige
    );
    wallBedRight.position.set(5.0, height / 2, 37);
    this.group.add(wallBedRight);

    // Bedroom wood door leaf (open)
    const bedDoorLeaf = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 7.5, 3.2),
      HOUSE_MATERIALS.doorWood
    );
    bedDoorLeaf.position.set(2.0, 3.75, 38.6);
    bedDoorLeaf.rotation.y = -Math.PI / 4;
    this.group.add(bedDoorLeaf);
  }

  private buildPorch(): void {
    // Overhang roof (Chajja)
    const overhang = new THREE.Mesh(
      new THREE.BoxGeometry(15.5, 0.5, 4.5),
      HOUSE_MATERIALS.wallExterior
    );
    overhang.position.set(0, 9.25, 2.0);
    this.group.add(overhang);

    // Porch welcome mat
    const mat = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 0.05, 2.5),
      HOUSE_MATERIALS.woodDark
    );
    mat.position.set(2.5, 0.03, 2.5);
    this.group.add(mat);

    // Porch decorative potted plant
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.5, 1.5, 16),
      HOUSE_MATERIALS.wallExterior
    );
    pot.position.set(-6.0, 0.75, 2.0);
    this.group.add(pot);

    const plantLeaves = new THREE.Mesh(
      new THREE.SphereGeometry(1.2, 12, 12),
      HOUSE_MATERIALS.plantGreen
    );
    plantLeaves.position.set(-6.0, 2.2, 2.0);
    this.group.add(plantLeaves);
  }

  private buildLivingAndDining(): void {
    // --- 1. L-Shaped Beige Sectional Sofa (Left Side, X: -6 to -2, Z: 8 to 16) ---
    // Main horizontal sofa back & seat
    const sofaMainSeat = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 1.3, 8.0),
      HOUSE_MATERIALS.fabricBeige
    );
    sofaMainSeat.position.set(-5.0, 0.8, 12.0);
    sofaMainSeat.castShadow = true;
    this.group.add(sofaMainSeat);

    const sofaMainBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 2.6, 8.0),
      HOUSE_MATERIALS.fabricBeige
    );
    sofaMainBack.position.set(-6.5, 1.5, 12.0);
    sofaMainBack.castShadow = true;
    this.group.add(sofaMainBack);

    // L-chaise return seat
    const sofaChaise = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 1.3, 3.0),
      HOUSE_MATERIALS.fabricBeige
    );
    sofaChaise.position.set(-3.5, 0.8, 15.0);
    sofaChaise.castShadow = true;
    this.group.add(sofaChaise);

    // Coffee table in center of sofa
    const coffeeTable = new THREE.Mesh(
      new THREE.BoxGeometry(3.5, 1.2, 2.2),
      HOUSE_MATERIALS.woodDark
    );
    coffeeTable.position.set(-3.5, 0.6, 11.5);
    coffeeTable.castShadow = true;
    this.group.add(coffeeTable);

    // Beige rug under sofa
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(7.5, 0.04, 10.0),
      HOUSE_MATERIALS.fabricWhiteBedding
    );
    rug.position.set(-4.0, 0.02, 12.5);
    this.group.add(rug);

    // --- 2. TV Console & Mounted TV (Right Wall, X = 7.0, Z = 9 to 18) ---
    const tvConsole = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 1.8, 9.0),
      HOUSE_MATERIALS.woodDark
    );
    tvConsole.position.set(6.6, 0.9, 13.5);
    tvConsole.castShadow = true;
    this.group.add(tvConsole);

    // Flat Screen TV
    const tvScreen = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 3.5, 6.5),
      HOUSE_MATERIALS.tvScreen
    );
    tvScreen.position.set(7.2, 4.8, 13.5);
    this.group.add(tvScreen);

    const tvFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.4, 3.7, 6.7),
      HOUSE_MATERIALS.metalBlack
    );
    tvFrame.position.set(7.3, 4.8, 13.5);
    this.group.add(tvFrame);

    // --- 3. 6-Seater Dining Table (Rear Living Room, Z = 19 to 23) ---
    const diningTable = new THREE.Mesh(
      new THREE.BoxGeometry(5.0, 0.3, 3.2),
      HOUSE_MATERIALS.woodLight
    );
    diningTable.position.set(-3.2, 2.6, 21.0);
    diningTable.castShadow = true;
    this.group.add(diningTable);

    // Table legs
    const legGeo = new THREE.BoxGeometry(0.3, 2.6, 0.3);
    const legPositions = [
      [-5.3, 1.3, 19.6],
      [-5.3, 1.3, 22.4],
      [-1.1, 1.3, 19.6],
      [-1.1, 1.3, 22.4],
    ];
    legPositions.forEach((pos) => {
      const leg = new THREE.Mesh(legGeo, HOUSE_MATERIALS.woodDark);
      leg.position.set(pos[0], pos[1], pos[2]);
      this.group.add(leg);
    });

    // 6 Dining Chairs
    const chairPositions = [
      [-5.8, 1.4, 20.0],
      [-5.8, 1.4, 21.0],
      [-5.8, 1.4, 22.0],
      [-0.6, 1.4, 20.0],
      [-0.6, 1.4, 21.0],
      [-0.6, 1.4, 22.0],
    ];
    chairPositions.forEach((pos) => {
      const chair = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 2.8, 0.9),
        HOUSE_MATERIALS.fabricBeige
      );
      chair.position.set(pos[0], pos[1], pos[2]);
      this.group.add(chair);
    });

    // Centerpiece plant on dining table
    const centerBowl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.4, 0.4, 12),
      HOUSE_MATERIALS.woodDark
    );
    centerBowl.position.set(-3.2, 2.9, 21.0);
    this.group.add(centerBowl);
  }

  private buildKitchen(): void {
    // Kitchen occupies Left Side (X: -7.75 to -1.5, Z: 24 to 37)
    // 1. Pantry storage counter & overhead cabinets (Z = 25 to 27.5)
    const pantryCounter = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 2.8, 2.2),
      HOUSE_MATERIALS.woodLight
    );
    pantryCounter.position.set(-5.5, 1.4, 25.5);
    pantryCounter.castShadow = true;
    this.group.add(pantryCounter);

    const pantryOverhead = new THREE.Mesh(
      new THREE.BoxGeometry(4.0, 2.2, 1.4),
      HOUSE_MATERIALS.woodDark
    );
    pantryOverhead.position.set(-5.5, 7.0, 25.5);
    this.group.add(pantryOverhead);

    // 2. Refrigerator (2'6" x 2'6", Z = 28 to 30.5)
    const fridge = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 6.8, 2.5),
      HOUSE_MATERIALS.metalChrome
    );
    fridge.position.set(-6.2, 3.4, 28.5);
    fridge.castShadow = true;
    this.group.add(fridge);

    // 3. Main Cooking Counter with Hob along Left Wall (Z = 31 to 37)
    const mainCounter = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 2.8, 6.0),
      HOUSE_MATERIALS.woodLight
    );
    mainCounter.position.set(-6.5, 1.4, 33.5);
    this.group.add(mainCounter);

    const graniteTop = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.2, 6.1),
      HOUSE_MATERIALS.graniteCounter
    );
    graniteTop.position.set(-6.5, 2.9, 33.5);
    this.group.add(graniteTop);

    // Gas hob cooktop
    const hob = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 0.1, 2.2),
      HOUSE_MATERIALS.metalBlack
    );
    hob.position.set(-6.4, 3.05, 33.0);
    this.group.add(hob);

    // 4. Rear Sink Counter along Kitchen Rear Wall (Z = 35.5 to 37)
    const sinkCounter = new THREE.Mesh(
      new THREE.BoxGeometry(4.5, 2.8, 1.8),
      HOUSE_MATERIALS.woodLight
    );
    sinkCounter.position.set(-4.0, 1.4, 35.8);
    this.group.add(sinkCounter);

    const sinkGranite = new THREE.Mesh(
      new THREE.BoxGeometry(4.6, 0.2, 1.9),
      HOUSE_MATERIALS.graniteCounter
    );
    sinkGranite.position.set(-4.0, 2.9, 35.8);
    this.group.add(sinkGranite);

    const sinkBasin = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.6, 1.2),
      HOUSE_MATERIALS.metalChrome
    );
    sinkBasin.position.set(-4.0, 2.7, 35.8);
    this.group.add(sinkBasin);
  }

  private buildStaircaseAndBath(): void {
    // Right Side (X: 1.5 to 7.75, Z: 24 to 37)
    // 1. Staircase (Z = 24.5 to 32.0)
    // 10 wooden steps going UP
    const numSteps = 10;
    const stepWidth = 5.0;
    const stepDepth = 0.75;
    const stepHeight = 0.8;

    for (let i = 0; i < numSteps; i++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(stepWidth, 0.25, stepDepth),
        HOUSE_MATERIALS.woodLight
      );
      step.position.set(4.5, i * stepHeight + 0.5, 25.0 + i * stepDepth);
      step.castShadow = true;
      this.group.add(step);
    }

    // Glass & Chrome Staircase Railing
    const railingGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 3.5, 7.5),
      HOUSE_MATERIALS.glassWindow
    );
    railingGlass.position.set(1.9, 4.0, 28.5);
    this.group.add(railingGlass);

    // 2. Toilet + Bath Zone (Z = 32.5 to 37.0, X = 1.5 to 7.5)
    // Shower Glass Partition inside bathroom
    const showerGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 7.5, 3.8),
      HOUSE_MATERIALS.glassWindow
    );
    showerGlass.position.set(4.5, 3.75, 35.0);
    this.group.add(showerGlass);

    // Bathroom vanity sink
    const vanity = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 2.8, 1.5),
      HOUSE_MATERIALS.woodLight
    );
    vanity.position.set(2.8, 1.4, 34.0);
    this.group.add(vanity);
  }

  private buildBedroom(): void {
    // Rear Parents Bedroom (Z = 37 to 50 ft)
    // 1. Double King Bed on Left Wall (X = -7.0 to -1.8, Z = 40 to 46.5)
    const bedFrame = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.5, 6.8),
      HOUSE_MATERIALS.woodLight
    );
    bedFrame.position.set(-4.5, 0.75, 43.5);
    bedFrame.castShadow = true;
    this.group.add(bedFrame);

    // Bed Mattress & White Linens
    const mattress = new THREE.Mesh(
      new THREE.BoxGeometry(4.8, 1.2, 6.4),
      HOUSE_MATERIALS.fabricWhiteBedding
    );
    mattress.position.set(-4.5, 1.8, 43.5);
    this.group.add(mattress);

    // Bed Headboard against left wall
    const headboard = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 4.2, 6.8),
      HOUSE_MATERIALS.woodDark
    );
    headboard.position.set(-7.2, 2.1, 43.5);
    this.group.add(headboard);

    // Bed Pillows
    const pillow1 = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.5, 2.2),
      HOUSE_MATERIALS.fabricBeige
    );
    pillow1.position.set(-6.2, 2.6, 42.0);
    this.group.add(pillow1);

    const pillow2 = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.5, 2.2),
      HOUSE_MATERIALS.fabricBeige
    );
    pillow2.position.set(-6.2, 2.6, 45.0);
    this.group.add(pillow2);

    // Nightstands & lamps
    const nightstand1 = new THREE.Mesh(
      new THREE.BoxGeometry(1.6, 2.0, 1.6),
      HOUSE_MATERIALS.woodDark
    );
    nightstand1.position.set(-6.5, 1.0, 39.5);
    this.group.add(nightstand1);

    const lamp1 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.7, 1.2, 12),
      HOUSE_MATERIALS.lampGlow
    );
    lamp1.position.set(-6.5, 2.8, 39.5);
    this.group.add(lamp1);

    // 2. Full-Height 2 ft Deep Wardrobe along Right Wall (X: 5.5 to 7.5, Z: 39 to 48)
    const wardrobe = new THREE.Mesh(
      new THREE.BoxGeometry(2.0, 8.5, 9.0),
      HOUSE_MATERIALS.woodDark
    );
    wardrobe.position.set(6.5, 4.25, 43.5);
    wardrobe.castShadow = true;
    this.group.add(wardrobe);

    // Wardrobe handles
    const handle1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 2.0, 0.1),
      HOUSE_MATERIALS.metalChrome
    );
    handle1.position.set(5.4, 4.5, 42.0);
    this.group.add(handle1);

    const handle2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 2.0, 0.1),
      HOUSE_MATERIALS.metalChrome
    );
    handle2.position.set(5.4, 4.5, 45.0);
    this.group.add(handle2);

    // Indoor Plant in corner near bedroom door
    const bedPlant = new THREE.Mesh(
      new THREE.SphereGeometry(1.3, 12, 12),
      HOUSE_MATERIALS.plantGreen
    );
    bedPlant.position.set(6.0, 2.5, 48.5);
    this.group.add(bedPlant);
  }

  private buildLighting(): void {
    // 1. Ambient warm indoor residential light
    const ambient = new THREE.AmbientLight(0xfff3e6, 0.75);
    this.group.add(ambient);
    this.lights.push(ambient);

    // 2. Main Sunlight streaming from front porch / windows
    const sunLight = new THREE.DirectionalLight(0xfffaed, 1.4);
    sunLight.position.set(5, 25, -15);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 80;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 30;
    sunLight.shadow.camera.bottom = -10;
    sunLight.shadow.bias = -0.0005;
    this.group.add(sunLight);
    this.lights.push(sunLight);

    // 3. Warm LED Ceiling Point Lights for each zone
    // Living room downlight
    const livingLight = new THREE.PointLight(0xffe6c2, 0.9, 25);
    livingLight.position.set(0, 8.5, 14);
    this.group.add(livingLight);
    this.lights.push(livingLight);

    // Dining table warm spotlight
    const diningLight = new THREE.PointLight(0xffdfb3, 0.8, 20);
    diningLight.position.set(-2.5, 8.5, 21);
    this.group.add(diningLight);
    this.lights.push(diningLight);

    // Kitchen & Staircase warm LED
    const kitchenLight = new THREE.PointLight(0xffeacd, 0.9, 22);
    kitchenLight.position.set(-2.0, 8.5, 30);
    this.group.add(kitchenLight);
    this.lights.push(kitchenLight);

    // Parents Bedroom cozy lamp & ceiling light
    const bedLight = new THREE.PointLight(0xffddb5, 1.0, 25);
    bedLight.position.set(0, 8.5, 43);
    this.group.add(bedLight);
    this.lights.push(bedLight);
  }
}
