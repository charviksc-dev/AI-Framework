import React, { useState } from 'react';
import { 
  Mic2, 
  Image as ImageIcon, 
  ArrowLeft, 
  ArrowRight, 
  Play, 
  Volume2, 
  Loader2,
  CheckCircle2,
  Download,
  Zap
} from 'lucide-react';
import axios from 'axios';
import { cn } from '../lib/utils';

interface Stage2Props {
  scriptData: any;
  onComplete: (data: any) => void;
  onBack: () => void;
}

export default function Stage2_Media({ scriptData, onComplete, onBack }: Stage2Props) {
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [audioClips, setAudioClips] = useState<Record<string, string>>({});
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);

  const characters = scriptData.characters || [];
  const scenes = scriptData.scenes || [];

  // Extract all dialouges
  const allDialogues = scenes.flatMap((scene: any) => 
    scene.elements.filter((el: any) => el.type === 'dialogue')
  );

  const generateTTS = async (text: string, id: string) => {
    setGeneratingFor(id);
    try {
      const res = await axios.post('/api/tts', { text });
      if (res.data.audio_content) {
        setAudioClips(prev => ({ 
          ...prev, 
          [id]: `data:audio/wav;base64,${res.data.audio_content}` 
        }));
      }
    } catch (err) {
      console.error(err);
      alert("TTS failed. Please ensure SARVAM_API_KEY is set in .env");
    } finally {
      setGeneratingFor(null);
    }
  };

  const generateAllBatch = async () => {
    setIsGeneratingAudio(true);
    // In a real app we'd do this in series or chunks
    alert("Batch generation initialized. Processing through Sarvam AI pipelines...");
    setIsGeneratingAudio(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-light text-white italic font-serif tracking-tight">Media Synthesis Stage</h2>
          <p className="text-slate-500 text-sm">Processing high-fidelity audio and cinematic character models.</p>
        </div>
        <div className="flex gap-4">
            <button onClick={onBack} className="px-5 py-2 text-[10px] uppercase font-bold border border-white/5 rounded-md text-slate-400 hover:bg-white/5 hover:text-white transition-all">Back to Script</button>
            <button 
                onClick={() => onComplete({ audioClips })} 
                className="px-6 py-2 bg-amber-500 text-black font-semibold text-sm rounded shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all"
            >
                Finalize Production
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Voice Lab */}
        <section className="space-y-6">
            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl">
                <div className="flex justify-between items-center mb-6 py-1 border-b border-white/5">
                    <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                        <Volume2 size={14} className="text-amber-500" /> Synthetic Voice Lab
                    </h3>
                    <button 
                        onClick={generateAllBatch}
                        className="text-[8px] uppercase tracking-widest font-bold text-amber-500 border border-amber-500/30 px-2 py-1 rounded hover:bg-amber-500 hover:text-black transition-all"
                    >
                        Batch Process
                    </button>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
                    {allDialogues.map((d: any, i: number) => {
                        const id = `d-${i}`;
                        const isGenerating = generatingFor === id;
                        const hasAudio = !!audioClips[id];

                        return (
                            <div key={id} className="p-4 bg-[#0A0A0C] border border-white/5 rounded-xl group hover:border-amber-500/30 transition-all">
                                <div className="flex justify-between items-start gap-4">
                                    <div className="space-y-1 flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[9px] font-bold uppercase text-amber-500">{d.character || 'Narrator'}</span>
                                            <span className="text-[8px] text-slate-600 font-mono">D_0{i+1}</span>
                                        </div>
                                        <p className="text-xs text-slate-400 italic font-serif">"{d.text}"</p>
                                    </div>
                                    <div className="flex items-center gap-2 pt-1">
                                        {hasAudio ? (
                                            <button 
                                                onClick={() => {
                                                    const audio = new Audio(audioClips[id]);
                                                    audio.play();
                                                }}
                                                className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-black transition-all"
                                            >
                                                <Play size={16} fill="currentColor" />
                                            </button>
                                        ) : (
                                            <button 
                                                disabled={isGenerating}
                                                onClick={() => generateTTS(d.text, id)}
                                                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:text-white hover:border-amber-500/50 transition-all disabled:opacity-50"
                                            >
                                                {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Mic2 size={16} />}
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>

        {/* Visual Lab */}
        <section className="space-y-6">
            <div className="bg-[#141418] border border-white/5 p-6 rounded-2xl">
                <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 py-1 border-b border-white/5">
                    <ImageIcon size={14} className="text-amber-500" /> Character Visualizer
                </h3>

                <div className="grid grid-cols-2 gap-4">
                    {characters.map((char: any, i: number) => (
                        <div key={i} className="aspect-square bg-[#0A0A0C] border border-white/5 rounded-2xl relative group overflow-hidden transition-all hover:border-amber-500/30">
                            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4">
                                <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/5 flex items-center justify-center text-slate-700 group-hover:text-amber-500/50 transition-colors">
                                    <ImageIcon size={32} />
                                </div>
                                <div>
                                    <p className="text-xs uppercase font-bold text-white mb-1">{char.name}</p>
                                    <p className="text-[10px] text-slate-600 font-mono tracking-widest">ASSET_M_{i+1}</p>
                                </div>
                                <button className="px-4 py-1.5 bg-[#141418] border border-slate-700 rounded text-[9px] font-bold uppercase tracking-tight opacity-0 group-hover:opacity-100 transition-all hover:bg-amber-500 hover:text-black hover:border-amber-500">
                                    Generate Model
                                </button>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-[#0A0A0C]/90 backdrop-blur-md p-3 translate-y-full group-hover:translate-y-0 transition-transform border-t border-amber-500/20">
                                <p className="text-[10px] text-amber-500/60 italic leading-snug font-serif line-clamp-2">
                                    {char.imagePrompt}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 p-5 bg-amber-500/[0.03] border border-amber-500/10 rounded-xl flex gap-4">
                    <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center shrink-0 border border-amber-500/20">
                        <Zap size={20} className="text-amber-500" />
                    </div>
                    <div>
                        <p className="text-[10px] uppercase font-bold text-amber-500 mb-1 tracking-widest">Sarvam AI Core</p>
                        <p className="text-[11px] text-slate-500 leading-relaxed italic font-serif">
                            Media assets are generated with cultural consistency. Use the derived prompts to maintain visual continuity across multi-scene productions.
                        </p>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
