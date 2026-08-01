import * as THREE from 'three';
import { WALKTHROUGH_WAYPOINTS, WalkthroughWaypoint } from '../types/architecture';

class WalkthroughCameraPath {
  private positionCurve: THREE.CatmullRomCurve3;
  private targetCurve: THREE.CatmullRomCurve3;

  constructor() {
    const posPoints = WALKTHROUGH_WAYPOINTS.map(
      (wp) => new THREE.Vector3(wp.position[0], wp.position[1], wp.position[2])
    );
    const targetPoints = WALKTHROUGH_WAYPOINTS.map(
      (wp) => new THREE.Vector3(wp.target[0], wp.target[1], wp.target[2])
    );

    this.positionCurve = new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.5);
    this.targetCurve = new THREE.CatmullRomCurve3(targetPoints, false, 'catmullrom', 0.5);
  }

  public getStateAtProgress(progress: number): {
    position: THREE.Vector3;
    target: THREE.Vector3;
    activeWaypoint: WalkthroughWaypoint;
    roomName: string;
    caption: string;
  } {
    const p = Math.max(0, Math.min(1, progress));
    const position = this.positionCurve.getPointAt(p);
    const target = this.targetCurve.getPointAt(p);

    // Find closest waypoint for text caption and room name
    let activeWaypoint = WALKTHROUGH_WAYPOINTS[0];
    for (let i = WALKTHROUGH_WAYPOINTS.length - 1; i >= 0; i--) {
      if (p >= WALKTHROUGH_WAYPOINTS[i].time - 0.04) {
        activeWaypoint = WALKTHROUGH_WAYPOINTS[i];
        break;
      }
    }

    return {
      position,
      target,
      activeWaypoint,
      roomName: activeWaypoint.roomName,
      caption: activeWaypoint.caption,
    };
  }

  public getTrajectoryPoints(count: number = 100): THREE.Vector3[] {
    return this.positionCurve.getPoints(count);
  }
}

export const walkthroughPath = new WalkthroughCameraPath();
