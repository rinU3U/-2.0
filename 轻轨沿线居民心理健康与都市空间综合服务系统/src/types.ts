/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum GameStage {
  CAMOUFLAGE = "CAMOUFLAGE",     // Phase 1: Daily masquerade Bureau website
  EVALUATION = "EVALUATION",     // Phase 2: Ten-question mental test
  RITUAL_COGNITIVE = "RITUAL",   // Phase 3: Citizen complaints / goat feeding / faceless alignment
  COLLAGE_GALLERY = "GALLERY",   // Phase 4: Zhang Wei's collage art exhibition
  SHUTDOWN = "SHUTDOWN"          // Phase 5: Complete blackout / connection severed
}

export interface Question {
  id: number;
  text: string;
  options: string[];
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  vx: number;
  vy: number;
}
