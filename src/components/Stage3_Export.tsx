import React from 'react';
import { 
  Play, 
  Download, 
  Share2, 
  ArrowLeft, 
  MonitorPlay,
  Film,
  Layers,
  Settings2
} from 'lucide-react';
import { cn } from '../lib/utils';

interface Stage3Props {
  scriptData: any;
  mediaData: any;
  onBack: () => void;
}

export default function Stage3_Export({ scriptData, mediaData, onBack }: Stage3Props) {
  const scenes = scriptData.scenes || [];
  const audioClips = mediaData.audioClips || {};

  return (
    <div className="space-y-8 pb-20">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-light text-white italic font-serif tracking-tight">Post-Production Stage</h2>
          <p className="text-slate-500 text-sm">Timeline orchestration and final indicator output generation.</p>
        </div>
        <div className="flex gap-4">
            <button onClick={onBack} className="px-5 py-2 text-[10px] uppercase font-bold border border-white/5 rounded-md text-slate-400 hover:bg-white/5 hover:text-white transition-all">Back to Synthesis</button>
            <button 
                className="px-6 py-2 bg-amber-500 text-black font-semibold text-sm rounded shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all"
            >
                Export Master 4K
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Timeline / Canvas */}
        <section className="lg:col-span-8 space-y-6">
            <div className="aspect-video bg-[#0A0A0C] border border-white/5 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group shadow-2xl">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-amber-500/5 via-transparent to-transparent opacity-50"></div>
                
                <MonitorPlay size={64} className="text-white/5 group-hover:text-amber-500/20 transition-colors mb-4" />
                <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600">Production Stream Offline</p>
                <div className="mt-8 flex gap-4">
                    <button className="w-14 h-14 rounded-full border border-white/10 bg-[#141418] flex items-center justify-center hover:border-amber-500/50 hover:text-amber-500 transition-all shadow-xl">
                        <Play size={24} className="ml-1" fill="currentColor" />
                    </button>
                </div>

                <div className="absolute bottom-4 left-6 right-6 h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-amber-500"></div>
                </div>
            </div>

            {/* Timeline Clips */}
            <div className="bg-[#141418] border border-white/5 p-5 rounded-2xl overflow-x-auto scrollbar-hide shadow-inner">
                <div className="flex gap-3 min-w-max h-24">
                    {scenes.map((scene: any, i: number) => {
                        return (
                            <div key={i} className="w-52 border border-white/5 bg-[#0A0A0C] rounded-xl p-4 relative group hover:border-amber-500/30 transition-all cursor-pointer">
                                <div className="text-[9px] font-mono mb-2 text-slate-600 uppercase tracking-widest">SC_{String(i+1).padStart(2, '0')}</div>
                                <p className="text-[10px] font-bold truncate uppercase text-slate-300">{scene.heading}</p>
                                <div className="absolute bottom-3 left-3 right-3 flex gap-1 pt-2">
                                    <div className="h-1 flex-1 bg-amber-500/30 rounded-full"></div>
                                    <div className="h-1 flex-1 bg-slate-800/50 rounded-full"></div>
                                </div>
                                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Settings2 size={12} className="text-slate-500 hover:text-amber-500" />
                                </div>
                            </div>
                        );
                    })}
                    <div className="w-32 border border-dashed border-white/10 rounded-xl flex items-center justify-center group cursor-pointer hover:bg-amber-500/5 hover:border-amber-500/30 transition-all">
                         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover:text-amber-500/50">+ ADD</span>
                    </div>
                </div>
            </div>
        </section>

        {/* Global Settings */}
        <section className="lg:col-span-4 space-y-6">
            <div className="bg-[#141418] border border-white/5 p-7 rounded-2xl space-y-8 shadow-xl">
                <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-amber-500 py-1 border-b border-amber-500/20 inline-block">Master Output Config</h3>
                
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Visual Aesthetic</label>
                        <select className="w-full bg-[#0A0A0C] border border-white/5 rounded-lg p-3 text-xs font-semibold outline-none focus:border-amber-500/50 text-slate-300">
                            <option>Noir & Moody / Varanasi Style</option>
                            <option>Vibrant / Cyber-City Bangalore</option>
                            <option>Rural / Folk / Cinematic</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Atmospheric Score</label>
                        <select className="w-full bg-[#0A0A0C] border border-white/5 rounded-lg p-3 text-xs font-semibold outline-none focus:border-amber-500/50 text-slate-300">
                            <option>Sitar Ambient / Minimalist</option>
                            <option>Epic Orchestral / Indic</option>
                            <option>Synth-wave / Hybrid</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 text-center">
                        <div className="p-5 bg-[#0A0A0C] border border-white/5 rounded-2xl group hover:border-amber-500/30 transition-all">
                            <Layers size={18} className="text-slate-600 mx-auto mb-3 group-hover:text-amber-500 transition-colors" />
                            <p className="text-[9px] font-bold uppercase text-slate-500 tracking-wider mb-1">Clips Ready</p>
                            <p className="text-2xl font-serif italic text-white leading-none">{scenes.length}</p>
                        </div>
                        <div className="p-5 bg-[#0A0A0C] border border-white/5 rounded-2xl group hover:border-amber-500/30 transition-all">
                            <Film size={18} className="text-slate-600 mx-auto mb-3 group-hover:text-amber-500 transition-colors" />
                            <p className="text-[9px] font-bold uppercase text-slate-500 tracking-wider mb-1">EST. Runtime</p>
                            <p className="text-2xl font-serif italic text-white leading-none">~{(scenes.length * 30 / 60).toFixed(1)}m</p>
                        </div>
                    </div>
                </div>

                <div className="pt-8 space-y-3">
                    <button className="w-full flex items-center justify-between p-4 bg-[#0A0A0C] border border-white/5 rounded-xl hover:border-amber-500/30 text-[11px] font-bold uppercase text-slate-400 hover:text-white transition-all shadow-md group">
                        <span>Production Bundle (.PROD)</span>
                        <Download size={16} className="group-hover:text-amber-500 transition-colors" />
                    </button>
                    <button className="w-full flex items-center justify-between p-4 bg-[#0A0A0C] border border-white/5 rounded-xl hover:border-amber-500/30 text-[11px] font-bold uppercase text-slate-400 hover:text-white transition-all shadow-md group">
                        <span>Agency Distribution Link</span>
                        <Share2 size={16} className="group-hover:text-amber-500 transition-colors" />
                    </button>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
}
