import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Clapperboard, 
  Mic2, 
  Video, 
  Sparkles, 
  ChevronRight, 
  ArrowLeft,
  Layout,
  Type,
  Image as ImageIcon,
  Play
} from 'lucide-react';
import { cn } from './lib/utils';
import Stage1_Script from './components/Stage1_Script';
import Stage2_Media from './components/Stage2_Media';
import Stage3_Export from './components/Stage3_Export';

type Stage = 'script' | 'media' | 'export';

export default function App() {
  const [currentStage, setCurrentStage] = useState<Stage>('script');
  const [scriptData, setScriptData] = useState<any>(null);
  const [mediaData, setMediaData] = useState<any>(null);

  const stages = [
    { id: 'script', label: 'Script Writing', icon: Type },
    { id: 'media', label: 'Media Assets', icon: Mic2 },
    { id: 'export', label: 'Final Edit', icon: Video },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-slate-200 font-sans selection:bg-amber-500 selection:text-black">
      {/* Header */}
      <nav className="border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 bg-[#0A0A0C]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
            <Clapperboard size={24} className="text-black" />
          </div>
          <div>
            <h1 className="font-sans text-xl font-bold tracking-tight uppercase leading-none text-white">
              IndicScript <span className="text-amber-500 underline decoration-2">Studio</span>
            </h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-500 font-medium">Sarvam AI Powered</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {stages.map((s, idx) => (
            <React.Fragment key={s.id}>
              <button
                onClick={() => {
                  if (s.id === 'media' && !scriptData) return;
                  if (s.id === 'export' && !mediaData) return;
                  setCurrentStage(s.id as Stage);
                }}
                disabled={(s.id === 'media' && !scriptData) || (s.id === 'export' && !mediaData)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md transition-all border",
                  currentStage === s.id 
                    ? "bg-amber-500/10 text-amber-500 border-amber-500/20" 
                    : "bg-transparent text-slate-400 border-transparent hover:bg-slate-800/40 disabled:opacity-20 disabled:cursor-not-allowed"
                )}
              >
                <s.icon size={16} />
                <span className="text-xs font-semibold whitespace-nowrap">{idx + 1}. {s.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-8">
        <AnimatePresence mode="wait">
          {currentStage === 'script' && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Stage1_Script 
                onComplete={(data) => {
                  setScriptData(data);
                  setCurrentStage('media');
                }} 
              />
            </motion.div>
          )}

          {currentStage === 'media' && scriptData && (
            <motion.div
              key="stage2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Stage2_Media 
                scriptData={scriptData}
                onComplete={(data) => {
                  setMediaData(data);
                  setCurrentStage('export');
                }}
                onBack={() => setCurrentStage('script')}
              />
            </motion.div>
          )}

          {currentStage === 'export' && mediaData && (
            <motion.div
              key="stage3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Stage3_Export 
                scriptData={scriptData}
                mediaData={mediaData}
                onBack={() => setCurrentStage('media')}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Decoration */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 pointer-events-none opacity-20">
        <div className="flex justify-between items-end border-t border-white/5 pt-2">
          <div className="text-[10px] font-mono tracking-widest text-amber-500">SYSTEM_OK // STAGE_{currentStage.toUpperCase()}</div>
          <div className="text-[10px] font-mono tracking-widest">INDIC_LLM=SARVAM_AI.V1 // AUDIO_OUT=BULBUL.V1</div>
        </div>
      </footer>
    </div>
  );
}
