import { motion } from 'motion/react';
import { Smartphone, Zap, Shield, Rocket, ArrowRight, Github } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { NeonButton, GlassCard } from '../components/UI';

export default function LandingPage() {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const features = [
    { icon: Zap, title: "AI Generation", desc: "Build full apps from simple text prompts in seconds." },
    { icon: Smartphone, title: "Multi-Platform", desc: "Export to Flutter, React Native, or Android Native." },
    { icon: Shield, title: "Play Store Ready", desc: "Signed APKs, AABs, and full Store listing support." },
    { icon: Rocket, title: "One-Click Deploy", desc: "Push directly to the Play Store via Google Play API." },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] h-[40%] w-[40%] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] h-[40%] w-[40%] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      <nav className="container mx-auto flex items-center justify-between px-8 py-8 relative z-10">
        <div className="flex items-center gap-2">
          <Smartphone className="text-cyan-500" size={32} />
          <span className="text-2xl font-bold tracking-tight">VibeCraft AI</span>
        </div>
        <div className="flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Pricing</a>
          <a href="#" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Docs</a>
          <NeonButton onClick={handleLogin} variant="outline" className="px-4 py-1.5 text-sm">
            Sign In
          </NeonButton>
        </div>
      </nav>

      <section className="container mx-auto px-8 pt-32 pb-20 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-7xl font-bold leading-[0.9] tracking-tighter mb-8 md:text-8xl lg:text-9xl">
              VIBE <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">CODE</span> <br />
              APPS NOW.
            </h1>
            <p className="max-w-xl text-xl text-gray-400 mb-10 leading-relaxed font-light">
              The professional AI app builder. Turn your vibes into Play Store ready 
              native applications in minutes. Zero boilerplate, maximum power.
            </p>
            <div className="flex items-center gap-4">
              <NeonButton onClick={handleLogin} className="px-8 py-4 text-lg">
                Start Building <ArrowRight className="inline ml-2" size={20} />
              </NeonButton>
              <button className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-8 py-4 font-medium transition-colors hover:bg-white/10">
                <Github size={20} /> View Demo
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.5 }}
            >
              <GlassCard className="h-full border-white/5 bg-white/[0.02]">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                  <f.icon className="text-cyan-400" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Floating Mockup Preview (Simulated) */}
      <div className="absolute right-[-10%] top-[20%] w-[50%] h-[70%] rotate-[-12deg] pointer-events-none opacity-40">
        <div className="w-full h-full rounded-[40px] border-[12px] border-white/10 bg-[#0A0A0A] shadow-2xl overflow-hidden">
          <div className="p-8 space-y-6">
            <div className="h-8 w-1/3 bg-white/5 rounded" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-40 bg-cyan-500/20 rounded-xl" />
              <div className="h-40 bg-purple-600/20 rounded-xl" />
            </div>
            <div className="h-64 bg-white/5 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
