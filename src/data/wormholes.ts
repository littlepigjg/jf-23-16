import type { Wormhole, WormholeResult } from '../types/game';
import { PLANETS, getPlanet } from './planets';

export const WORMHOLES: Wormhole[] = [
  {
    id: 'wormhole-1',
    fromPlanetId: 'terra-nova',
    toPlanetId: 'aurora',
    instability: 0.25,
    midX: 0.48,
    midY: 0.42,
  },
  {
    id: 'wormhole-2',
    fromPlanetId: 'oreon',
    toPlanetId: 'forge',
    instability: 0.35,
    midX: 0.5,
    midY: 0.52,
  },
  {
    id: 'wormhole-3',
    fromPlanetId: 'crystal',
    toPlanetId: 'nexus',
    instability: 0.3,
    midX: 0.38,
    midY: 0.5,
  },
  {
    id: 'wormhole-4',
    fromPlanetId: 'forge',
    toPlanetId: 'aurora',
    instability: 0.4,
    midX: 0.72,
    midY: 0.48,
  },
];

export const getWormholesFromPlanet = (planetId: string): Wormhole[] => {
  return WORMHOLES.filter((w) => w.fromPlanetId === planetId || w.toPlanetId === planetId);
};

export const getWormholeDestination = (wormhole: Wormhole, fromPlanetId: string): string => {
  if (wormhole.fromPlanetId === fromPlanetId) {
    return wormhole.toPlanetId;
  }
  return wormhole.fromPlanetId;
};

export const rollWormholeResult = (wormhole: Wormhole, fromPlanetId: string): WormholeResult => {
  const destPlanetId = getWormholeDestination(wormhole, fromPlanetId);
  const destPlanet = getPlanet(destPlanetId);
  const roll = Math.random();

  if (roll < 1 - wormhole.instability) {
    return {
      type: 'success',
      actualPlanetId: destPlanetId,
      message: `虫洞稳定运行，你成功抵达了${destPlanet?.name ?? '目标星球'}！`,
    };
  }

  const misplaceChance = wormhole.instability * 0.6;
  if (roll < 1 - wormhole.instability + misplaceChance) {
    const otherPlanets = PLANETS.filter(
      (p) => p.id !== destPlanetId && p.id !== fromPlanetId
    );
    const randomPlanet = otherPlanets[Math.floor(Math.random() * otherPlanets.length)];
    return {
      type: 'misplaced',
      actualPlanetId: randomPlanet.id,
      message: `虫洞空间坐标偏移！你被传送到了${randomPlanet.name}，而非原定目的地。`,
    };
  }

  const turbulenceDamage = Math.floor(15 + Math.random() * 20);
  return {
    type: 'turbulence',
    actualPlanetId: destPlanetId,
    shieldDamage: turbulenceDamage,
    message: `遭遇空间乱流！护盾受损 ${turbulenceDamage} 点，但你最终抵达了${destPlanet?.name ?? '目标星球'}。`,
  };
};

export const getWormholeAtPosition = (
  x: number,
  y: number,
  toCanvasCoord: (px: number, py: number) => { x: number; y: number },
  clickRadius: number
): Wormhole | null => {
  for (const wormhole of WORMHOLES) {
    const pos = toCanvasCoord(wormhole.midX, wormhole.midY);
    const dist = Math.sqrt((x - pos.x) ** 2 + (y - pos.y) ** 2);
    if (dist <= clickRadius) {
      return wormhole;
    }
  }
  return null;
};
