import { useGameStore } from '../store/useGameStore';
import { WORMHOLES, getWormholeDestination } from '../data/wormholes';
import { getPlanet } from '../data/planets';

export default function WormholeConfirmModal() {
  const wormholeConfirmState = useGameStore((s) => s.wormholeConfirmState);
  const currentPlanetId = useGameStore((s) => s.currentPlanetId);
  const closeWormholeConfirm = useGameStore((s) => s.closeWormholeConfirm);
  const startWormholeTravel = useGameStore((s) => s.startWormholeTravel);

  if (!wormholeConfirmState) return null;

  const wormhole = WORMHOLES.find((w) => w.id === wormholeConfirmState.wormholeId);
  if (!wormhole) return null;

  const destPlanetId = getWormholeDestination(wormhole, currentPlanetId);
  const destPlanet = getPlanet(destPlanetId);
  const currentPlanet = getPlanet(currentPlanetId);

  const successChance = Math.round((1 - wormhole.instability) * 100);
  const misplaceChance = Math.round(wormhole.instability * 0.6 * 100);
  const turbulenceChance = Math.round(wormhole.instability * 0.4 * 100);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-md mx-4 panel corner-deco scanlines p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col items-center text-center mb-6">
          <div className="text-6xl mb-4 animate-pulse">🌀</div>
          <h2 className="font-orbitron text-2xl font-bold text-purple-400 tracking-wider mb-3">
            不稳定虫洞
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            你发现了一个连接 <span className="text-purple-300 font-semibold">{currentPlanet?.name}</span>{' '}
            和 <span className="text-purple-300 font-semibold">{destPlanet?.name}</span> 的虫洞。
            它可以让你瞬间抵达目的地，但存在一定风险。
          </p>
        </div>

        <div className="divider-glow mb-5" />

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">传送成功</span>
            <span className="text-green-400 font-semibold">{successChance}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-600 to-green-400 transition-all duration-300"
              style={{ width: `${successChance}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">坐标偏移（传送到其他星球）</span>
            <span className="text-yellow-400 font-semibold">{misplaceChance}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400 transition-all duration-300"
              style={{ width: `${misplaceChance}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">空间乱流（护盾受损）</span>
            <span className="text-red-400 font-semibold">{turbulenceChance}%</span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${turbulenceChance}%` }}
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={closeWormholeConfirm}
            className="flex-1 px-4 py-3 rounded-lg border border-slate-700 bg-slate-800/50
              hover:bg-slate-700/50 hover:border-slate-600 transition-all duration-200
              text-slate-300 font-semibold active:scale-[0.98]"
          >
            取消
          </button>
          <button
            onClick={() => startWormholeTravel(wormhole.id)}
            className="flex-1 px-4 py-3 rounded-lg border border-purple-500/50 bg-purple-600/20
              hover:bg-purple-600/40 hover:border-purple-400 transition-all duration-200
              text-purple-300 font-semibold active:scale-[0.98]"
          >
            冒险进入
          </button>
        </div>
      </div>
    </div>
  );
}
