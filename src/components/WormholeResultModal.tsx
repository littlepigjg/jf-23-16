import { useGameStore } from '../store/useGameStore';
import type { WormholeResult } from '../types/game';

const RESULT_CONFIG: Record<WormholeResult['type'], { icon: string; title: string; bgClass: string; titleClass: string; textClass: string }> = {
  success: {
    icon: '🌀',
    title: '传送成功！',
    bgClass: 'bg-green-500/15 border border-green-500/40',
    titleClass: 'text-green-300',
    textClass: 'text-green-200',
  },
  misplaced: {
    icon: '❓',
    title: '坐标偏移！',
    bgClass: 'bg-yellow-500/15 border border-yellow-500/40',
    titleClass: 'text-yellow-300',
    textClass: 'text-yellow-200',
  },
  turbulence: {
    icon: '⚡',
    title: '遭遇空间乱流！',
    bgClass: 'bg-red-500/15 border border-red-500/40',
    titleClass: 'text-red-300',
    textClass: 'text-red-200',
  },
};

export default function WormholeResultModal() {
  const wormholeResultState = useGameStore((s) => s.wormholeResultState);
  const closeWormholeResult = useGameStore((s) => s.closeWormholeResult);

  if (!wormholeResultState) return null;

  const { result } = wormholeResultState;
  const config = RESULT_CONFIG[result.type];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-md mx-4 panel corner-deco scanlines p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`flex flex-col items-center text-center py-6 rounded-lg ${config.bgClass}`}>
          <div className="text-5xl mb-4 animate-bounce">
            {config.icon}
          </div>
          <h3 className={`text-lg font-bold mb-3 ${config.titleClass}`}>
            {config.title}
          </h3>
          <p className={`px-4 text-sm leading-relaxed mb-5 ${config.textClass}`}>
            {result.message}
          </p>
          <button
            onClick={closeWormholeResult}
            className="px-6 py-2 rounded-lg border border-slate-600 bg-slate-800/50
              hover:bg-slate-700/50 hover:border-slate-500 transition-all duration-200
              text-slate-300 font-semibold active:scale-[0.98]"
          >
            确定
          </button>
        </div>
      </div>
    </div>
  );
}
