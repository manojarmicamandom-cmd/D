import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Smartphone, 
  Code2, 
  Settings, 
  Download, 
  Sparkles, 
  Terminal,
  Play,
  Share2,
  ChevronRight,
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { GlassCard, NeonButton } from '../components/UI';
import { generateAppStructure } from '../lib/gemini';
import { auth, db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { cn } from '../lib/utils';

export default function AppBuilder() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code' | 'config'>('preview');
  const [appData, setAppData] = useState<any>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  
  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setMessages(prev => [...prev, { role: 'user', content: prompt }]);
    
    try {
      const result = await generateAppStructure(prompt);
      setAppData(result);
      setMessages(prev => [...prev, { role: 'ai', content: `I've designed the "${result.name}" app. Based on your vibes, it features ${result.pages.length} pages built with ${result.techStack}.` }]);
      
      // Save to Firebase
      await addDoc(collection(db, 'projects'), {
        ownerId: auth.currentUser?.uid,
        name: result.name,
        description: prompt,
        techStack: result.techStack,
        status: 'completed',
        complexity: result.complexity,
        config: result,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'ai', content: "Sorry, I hit a snag while generating your app. Let's try again!" }]);
    } finally {
      setIsGenerating(false);
      setPrompt('');
    }
  };

  return (
    <div className="flex h-[calc(100vh-120px)] gap-6 overflow-hidden">
      {/* Left Column: AI Assistant & Work Log */}
      <div className="flex w-96 flex-col gap-6">
        <GlassCard className="flex-1 flex flex-col p-4">
          <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="text-cyan-400" size={18} />
              <h2 className="font-bold">AI Architect</h2>
            </div>
            <div className="flex gap-1">
              <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
              <div className="h-2 w-2 rounded-full bg-cyan-500/50 animate-pulse delay-75" />
            </div>
          </div>
          
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-hide">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center opacity-50">
                <Terminal size={40} className="mb-4" />
                <p className="text-sm">Describe your app idea below to begin.</p>
              </div>
            ) : (
              messages.map((m, i) => (
                <div key={i} className={cn(
                  "rounded-xl p-3 text-sm",
                  m.role === 'user' ? "bg-white/10 ml-6" : "bg-cyan-500/10 mr-6 border border-cyan-500/20"
                )}>
                  <p className="leading-relaxed">{m.content}</p>
                </div>
              ))
            )}
            {isGenerating && (
              <div className="flex items-center gap-2 text-cyan-400 text-xs italic">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce delay-75">●</span>
                <span className="animate-bounce delay-150">●</span>
                <span>Generating app architecture...</span>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 bg-white/5 p-2 rounded-xl border border-white/10">
            <input 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="Explain the app's 'vibe'..."
              className="flex-1 bg-transparent px-2 text-sm outline-none"
            />
            <button 
              onClick={handleGenerate}
              disabled={isGenerating}
              className="h-8 w-8 flex items-center justify-center rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 transition-colors"
            >
              <Send size={16} />
            </button>
          </div>
        </GlassCard>

        <GlassCard className="h-40 p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Selected Stack</h3>
          <div className="flex items-center gap-3 p-3 rounded-lg border border-white/10 bg-white/5">
            <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-cyan-500/10">
              <Code2 className="text-cyan-400" size={20} />
            </div>
            <div>
              <p className="text-sm font-bold">{appData?.techStack === 'react-native' ? 'React Native' : 'Flutter Engine'}</p>
              <p className="text-[10px] text-gray-500 uppercase">Production Grade</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main Workspace: Preview & Code */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
            <button 
              onClick={() => setActiveTab('preview')}
              className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", activeTab === 'preview' ? "bg-white/10 text-white shadow-sm" : "text-gray-400 hover:text-white")}
            >
              Live Preview
            </button>
            <button 
              onClick={() => setActiveTab('code')}
              className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", activeTab === 'code' ? "bg-white/10 text-white shadow-sm" : "text-gray-400 hover:text-white")}
            >
              Source Code
            </button>
            <button 
              onClick={() => setActiveTab('config')}
              className={cn("px-4 py-2 rounded-lg text-sm font-medium transition-all", activeTab === 'config' ? "bg-white/10 text-white shadow-sm" : "text-gray-400 hover:text-white")}
            >
              App Config
            </button>
          </div>

          <div className="flex gap-3">
            <NeonButton variant="outline" className="flex items-center gap-2">
              <Download size={16} /> Export ZIP
            </NeonButton>
            <NeonButton className="flex items-center gap-2">
              <Play size={16} /> Build APK
            </NeonButton>
          </div>
        </div>

        <GlassCard className="flex-1 p-0 overflow-hidden relative border-cyan-500/10">
          <AnimatePresence mode="wait">
            {activeTab === 'preview' ? (
              <motion.div 
                key="preview"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="h-full w-full flex items-center justify-center bg-[#070707]"
              >
                {!appData ? (
                  <div className="text-center">
                    <Smartphone size={100} className="mx-auto mb-6 text-gray-800 animate-pulse" />
                    <p className="text-gray-500">Awaiting AI generation...</p>
                  </div>
                ) : (
                  /* THE EMULATOR */
                  <div className="relative h-[650px] w-[320px] rounded-[48px] border-[10px] border-[#1A1A1A] bg-[#000] shadow-[0_0_100px_rgba(6,182,212,0.1)] overflow-hidden">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-[#1A1A1A] rounded-b-2xl z-20" />
                    <div className="h-full w-full p-6 pt-10 space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="h-3 w-16 bg-white/10 rounded" />
                        <div className="flex gap-1 font-mono text-[10px] text-white/50">9:41</div>
                      </div>
                      
                      <h3 className="text-2xl font-bold">{appData.name}</h3>
                      
                      <div className="space-y-3">
                        {appData.pages.map((p: any, i: number) => (
                          <div key={i} className="group p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-cyan-500/50 cursor-pointer transition-all">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{p.name}</span>
                              <ChevronRight size={14} className="text-gray-600 group-hover:text-cyan-400" />
                            </div>
                            <p className="text-[10px] text-gray-500 mt-1 line-clamp-1">{p.description}</p>
                          </div>
                        ))}
                      </div>

                      <div className="absolute bottom-10 left-6 right-6 h-12 rounded-2xl flex items-center justify-center uppercase tracking-widest text-[10px] font-bold text-black" style={{ backgroundColor: appData.colorPalette.primary }}>
                        Explore Features
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : activeTab === 'code' ? (
              <motion.div 
                key="code"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="h-full w-full overflow-hidden"
              >
                <div className="flex h-10 items-center justify-between bg-[#111] px-4 border-b border-white/5">
                  <div className="flex gap-4">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-cyan-400">Main.dart</span>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-gray-600">App.tsx</span>
                  </div>
                  <Share2 size={14} className="text-gray-500" />
                </div>
                <SyntaxHighlighter 
                  language="javascript" 
                  style={vscDarkPlus}
                  customStyle={{ background: 'transparent', padding: '24px', fontSize: '13px', margin: 0, height: '100%', overflow: 'auto' }}
                >
                  {appData ? `// Generated ${appData.techStack.toUpperCase()} App: ${appData.name}\n\nimport 'framework_native';\n\nconst App = () => {\n  return (\n    <Architecture complexity="${appData.complexity}">\n      <Palette color="${appData.colorPalette.primary}" />\n      {pages.map(page => <Render key={page.id} />)}\n    </Architecture>\n  );\n}\n\n// Total Pages: ${appData.pages.length}\n// Target SDK: API Level 34 (Android 14)` : '// No code generated yet. Use the AI Architect to initiate building.'}
                </SyntaxHighlighter>
              </motion.div>
            ) : (
              <motion.div 
                key="config"
                className="p-8 h-full overflow-auto"
              >
                <h3 className="text-xl font-bold mb-6">Play Store Distribution Settings</h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase text-gray-500 font-bold">Package Name</label>
                      <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm" value="com.vibecraft.generated_app" disabled />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs uppercase text-gray-500 font-bold">Version Code</label>
                       <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm" value="1.0.0 (1)" disabled />
                    </div>
                    <div className="space-y-2">
                       <label className="text-xs uppercase text-gray-500 font-bold">Privacy Policy URL</label>
                       <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm" value="https://vibecraft.ai/p/privacy" disabled />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="p-4 rounded-xl border border-dashed border-white/10 bg-white/2 text-center">
                      <span className="text-xs text-gray-500">Drop App Icon (512x512)</span>
                    </div>
                    <div className="p-4 rounded-xl border border-dashed border-white/10 bg-white/2 text-center">
                      <span className="text-xs text-gray-500">Drop Splash Screen (1080x1920)</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </div>
    </div>
  );
}
