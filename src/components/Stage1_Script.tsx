import React, { useState } from 'react';
import { 
  Search, 
  Zap, 
  Youtube, 
  Lightbulb, 
  Languages, 
  CheckCircle2, 
  ListRestart,
  ArrowRight,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import axios from 'axios';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface Stage1Props {
  onComplete: (data: any) => void;
}

export default function Stage1_Script({ onComplete }: Stage1Props) {
  const [source, setSource] = useState<'idea' | 'youtube' | 'topics'>('idea');
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState('English');
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<any[]>([]);
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [fullScript, setFullScript] = useState<any>(null);

  const languages = ['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Malayalam'];

  const topics = [
    'Mystery', 'Facts', 'Science', 'Cyber Security', 
    'Horror', 'Comedy', 'Fantasy', 'Thriller', 
    'Folklore', 'Sci-Fi'
  ];

  const handleResearch = async () => {
    setIsLoading(true);
    try {
      const res = await axios.post('/api/research', { source, input, language });
      setOptions(res.data.options || []);
      setSelectedOption(null);
    } catch (err) {
      alert("Research failed. Please check if server is running and Gemini key is set.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateScript = async (option: any) => {
    setSelectedOption(option);
    setIsLoading(true);
    try {
      const res = await axios.post('/api/generate-script', { ...option, language });
      setFullScript(res.data);
    } catch (err) {
      alert("Script generation failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Input Selection */}
      <section className={cn("grid grid-cols-1 md:grid-cols-2 gap-8", (options.length > 0) && "opacity-50 pointer-events-none")}>
        <div className="space-y-6">
          <div className="mb-8">
            <h2 className="text-3xl font-light text-white italic font-serif tracking-tight">Script Generation Stage</h2>
            <p className="text-slate-500 text-sm">Synthesizing ideas into cinematic local-language screenplays.</p>
          </div>

          <div className="bg-[#141418] p-6 rounded-2xl border border-white/5 space-y-6">
            <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Input Source</label>
            <div className="flex gap-2">
              {[
                { id: 'idea', icon: Lightbulb, label: 'Story Idea' },
                { id: 'youtube', icon: Youtube, label: 'YT Link' },
                { id: 'topics', icon: ListRestart, label: 'Topics' },
              ].map(s => (
                <button
                  key={s.id}
                  onClick={() => setSource(s.id as any)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-2 p-3 border rounded-lg transition-all",
                    source === s.id 
                      ? "bg-amber-500/10 text-amber-500 border-amber-500/30" 
                      : "bg-[#0A0A0C] border-slate-700/50 text-slate-400 hover:border-slate-600"
                  )}
                >
                  <s.icon size={16} />
                  <span className="text-[10px] font-bold tracking-tight">{s.label}</span>
                </button>
              ))}
            </div>

            {source === 'topics' ? (
              <div className="grid grid-cols-2 gap-2">
                {topics.map(t => (
                  <button
                    key={t}
                    onClick={() => setInput(t)}
                    className={cn(
                      "p-3 text-xs border rounded-xl transition-all font-bold uppercase tracking-tight",
                      input === t 
                        ? "bg-amber-500 text-black border-amber-500" 
                        : "bg-[#0A0A0C] border-slate-700/50 text-slate-400 hover:border-slate-600"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            ) : (
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={source === 'idea' ? "Describe your story idea here..." : source === 'youtube' ? "Paste YouTube URL here..." : "Choose context..."}
                className="w-full bg-[#0A0A0C] border border-slate-700/50 rounded-xl p-4 h-32 focus:border-amber-500/50 outline-none transition-all font-sans text-sm leading-relaxed text-slate-300 resize-none"
              />
            )}
          </div>

          <div className="bg-[#141418] p-6 rounded-2xl border border-white/5 space-y-6">
            <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Local Language Models</label>
            <div className="grid grid-cols-3 gap-2">
              {languages.map(l => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={cn(
                    "p-2 text-[10px] border rounded transition-all font-medium",
                    language === l ? "border-amber-500/40 bg-amber-500/10 text-white" : "border-white/10 bg-[#0A0A0C] text-slate-500 hover:text-slate-300"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>

            <button
              onClick={handleResearch}
              disabled={isLoading || !input}
              className="w-full bg-amber-500 text-black font-bold text-sm rounded-lg p-3 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isLoading ? "Synthesizing..." : "Generate Ideas"} <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="bg-[#141418] rounded-2xl border border-white/5 p-8 relative overflow-hidden flex flex-col justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-50"></div>
            <Sparkles className="absolute -top-10 -right-10 text-amber-500/5" size={300} />
            <div className="relative z-10 space-y-6">
                <div className="w-12 h-12 bg-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                  <Zap className="text-amber-500" size={24} />
                </div>
                <div>
                  <h3 className="text-4xl font-serif italic text-white mb-2 leading-none">Cinematic Intel</h3>
                  <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
                      Our engine analyzes cultural nuances of the chosen Indic language to ensure authentic dialogue delivery and localized storytelling tropes.
                  </p>
                </div>
                <div className="flex gap-2 pt-4">
                    <div className="px-2 py-1 bg-[#0A0A0C] border border-white/5 rounded text-[8px] uppercase tracking-widest font-bold text-slate-500">SARVAM_INDIC_V1</div>
                    <div className="px-2 py-1 bg-[#0A0A0C] border border-white/5 rounded text-[8px] uppercase tracking-widest font-bold text-slate-500">HI_RES_SCREENPLAY</div>
                </div>
            </div>
        </div>
      </section>

      {/* Options Selection */}
      <AnimatePresence>
        {options.length > 0 && !fullScript && (
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 pt-12 border-t border-white/5"
          >
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Sarvam Ideas Complete
                </h3>
                <h2 className="text-3xl font-serif italic text-white">Select a Story Angle</h2>
              </div>
              
              {selectedOption && (
                <button
                  onClick={() => handleGenerateScript(selectedOption)}
                  disabled={isLoading}
                  className="bg-white text-black text-xs font-bold px-6 py-3 rounded-lg hover:bg-amber-500 transition-colors uppercase tracking-tight flex items-center gap-2"
                >
                  {isLoading ? "Architecting Script..." : "Generate Full Screenplay"} <ArrowRight size={16} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedOption(opt)}
                  className={cn(
                    "p-6 border rounded-xl text-left transition-all group relative",
                    selectedOption?.title === opt.title 
                      ? "bg-gradient-to-b from-slate-800/40 to-transparent border-amber-500" 
                      : "bg-[#141418] border-white/5 hover:border-amber-500/30"
                  )}
                >
                  <div className="absolute top-2 right-4 text-[9px] font-mono opacity-20 uppercase">Idea_0{i+1}</div>
                  {selectedOption?.title === opt.title && (
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-amber-500 text-[8px] font-bold text-black rounded animate-in fade-in zoom-in">SELECTED</div>
                  )}
                  <span className="text-amber-500 text-[10px] font-mono">ANGLE_{i+1}</span>
                  <h4 className="text-lg font-semibold text-white mb-2 mt-1">{opt.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-3 mb-4 italic leading-relaxed">{opt.concept}</p>
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => {setOptions([]); setInput('');}}
              className="text-[10px] text-slate-500 uppercase tracking-widest font-bold hover:text-white flex items-center gap-2"
            >
              <ArrowLeft size={12} /> Back to Input
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Full Script Preview */}
      <AnimatePresence>
        {fullScript && (
          <motion.section 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6 pt-12 border-t border-white/5"
          >
            <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-3xl font-light text-white italic font-serif tracking-tight">Active Screenplay</h2>
                  <p className="text-slate-500 text-sm">Reviewing production-ready blueprint in {language}.</p>
                </div>
                <button
                    onClick={() => onComplete(fullScript)}
                    className="bg-amber-500 text-black font-semibold text-sm rounded shadow-lg shadow-amber-500/20 px-8 py-3 flex items-center gap-2 hover:translate-y-[-2px] transition-all"
                >
                    Proceed to Visualizer <ArrowRight size={18} />
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Script Feed */}
                <div className="lg:col-span-8 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col h-[700px]">
                    <div className="p-4 border-b border-white/5 flex justify-between bg-white/[0.02] rounded-t-2xl">
                      <div className="flex gap-6">
                        <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest">Master Script</span>
                        <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">{fullScript.scenes.length} Scenes</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-mono">LANGUAGE: {language.toUpperCase()}</span>
                    </div>

                    <div className="flex-1 overflow-y-auto p-12 space-y-16 scrollbar-hide">
                      {fullScript.scenes.map((scene: any, i: number) => (
                          <div key={i} className="max-w-2xl mx-auto space-y-10">
                              <div className="text-center space-y-2">
                                <p className="uppercase text-sm font-bold text-slate-100 tracking-widest">SCENE {i+1}: {scene.heading}</p>
                                <p className="italic text-slate-500 text-[10px] uppercase tracking-wide">[CAMERA: {scene.cameraAngle}]</p>
                              </div>
                              
                              <div className="space-y-6 leading-relaxed">
                                  {scene.elements.map((el: any, j: number) => (
                                      <div key={j} className={cn(
                                          "px-4",
                                          el.type === 'dialogue' ? "max-w-md mx-auto text-center" : "italic text-slate-400 font-serif text-sm border-l border-white/10 pl-6"
                                      )}>
                                          {el.character && (
                                              <p className="uppercase text-xs font-bold text-white mb-2">{el.character}</p>
                                          )}
                                          <p className={cn(
                                              el.type === 'dialogue' ? "text-lg text-slate-200 font-serif" : "text-sm"
                                          )}>
                                              {el.type === 'action' ? `${el.text}` : el.text}
                                          </p>
                                      </div>
                                  ))}
                              </div>
                          </div>
                      ))}
                    </div>

                    <div className="p-4 bg-amber-500/5 border-t border-white/5 rounded-b-2xl">
                      <div className="flex items-center gap-4">
                        <div className="flex-1 h-1 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2 }}
                            className="h-full bg-amber-500"
                          />
                        </div>
                        <span className="text-[10px] font-bold text-slate-500">100% GENERATION COMPLETE</span>
                      </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-[#141418] p-6 rounded-2xl border border-white/5">
                        <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-6 py-1 border-b border-white/5">Cast & Bio Data</h4>
                        <div className="space-y-4">
                            {fullScript.characters.map((char: any, i: number) => (
                                <div key={i} className="p-4 bg-[#0A0A0C] border border-white/5 rounded-xl group transition-all hover:border-amber-500/30">
                                    <div className="flex justify-between items-start mb-2">
                                      <p className="font-bold uppercase text-xs text-white">{char.name}</p>
                                      <span className="text-[8px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400">BIO_0{i+1}</span>
                                    </div>
                                    <p className="text-[10px] text-slate-500 leading-relaxed mb-4">{char.description}</p>
                                    <div className="p-2 bg-slate-900/50 rounded border border-white/5 text-[8px] text-amber-500/40 font-mono italic break-words">
                                        PROMPT: {char.imagePrompt}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
