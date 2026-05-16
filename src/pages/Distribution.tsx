import { useState } from 'react';
import { 
  CheckCircle2, 
  Shield, 
  FileText, 
  Smartphone, 
  Globe, 
  ExternalLink, 
  Play, 
  DollarSign, 
  ToggleRight, 
  ToggleLeft,
  Upload,
  Image as ImageIcon,
  Settings2,
  Layers,
  ChevronRight,
  Plus
} from 'lucide-react';
import { GlassCard, NeonButton } from '../components/UI';

export default function Distribution() {
  const [admobConfig, setAdmobConfig] = useState({
    appId: '',
    bannerEnabled: false,
    interstitialEnabled: false
  });

  const [buildConfig, setBuildConfig] = useState({
    minSdk: '24',
    targetSdk: '34',
    versionName: '1.0.0',
    versionCode: '1',
    packageName: 'com.vibecraft.generated_app'
  });

  const [assets, setAssets] = useState<{icon: string | null, screenshots: string[]}>({
    icon: null,
    screenshots: []
  });

  const [checklist, setChecklist] = useState([
    { id: 1, text: 'Signed AAB generated', status: 'completed' },
    { id: 2, text: 'App manifest optimized for API 34', status: 'completed' },
    { id: 3, text: 'Privacy Policy generated', status: 'pending' },
    { id: 4, text: 'Play Store graphic assets (512px icon, screenshots)', status: 'pending' },
    { id: 5, text: 'AdMob App ID configured', status: 'pending' },
    { id: 6, text: 'Internal testing track initialized', status: 'pending' },
  ]);

  const toggleStatus = (id: number) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, status: item.status === 'completed' ? 'pending' : 'completed' } : item
    ));
  };

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0]);
      setAssets(prev => ({ ...prev, icon: url }));
      // Automatically complete the checklist item if icon is uploaded
      setChecklist(prev => prev.map(item => item.id === 4 ? { ...item, status: 'completed' } : item));
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Distribution Center</h1>
        <p className="text-gray-400">Get your app ready for the Google Play Store and beyond.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-8">
          {/* Play Store Checklist */}
          <GlassCard className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                 <Smartphone className="text-cyan-400" size={20} /> Play Store Readiness
              </h2>
              <span className="text-xs font-mono text-gray-500">
                {checklist.filter(c => c.status === 'completed').length}/{checklist.length} Tasks
              </span>
            </div>

            <div className="space-y-3">
              {checklist.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => toggleStatus(item.id)}
                  className="group flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 cursor-pointer transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className={item.status === 'completed' ? "text-cyan-400" : "text-gray-600"}>
                      <CheckCircle2 size={20} />
                    </div>
                    <span className={item.status === 'completed' ? "text-white" : "text-gray-400"}>
                      {item.text}
                    </span>
                  </div>
                  <ChevronRight size={14} className="text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>

            <NeonButton className="w-full flex items-center justify-center gap-2">
              <Play size={18} /> Initiate Publish Sequence
            </NeonButton>
          </GlassCard>

          {/* Build Configuration */}
          <GlassCard className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-cyan-400">
               <Settings2 size={20} /> Build Settings
            </h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Package Name</label>
                <input 
                  type="text"
                  value={buildConfig.packageName}
                  onChange={(e) => setBuildConfig({...buildConfig, packageName: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-cyan-500/50 outline-none transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Min SDK</label>
                <select 
                  value={buildConfig.minSdk}
                  onChange={(e) => setBuildConfig({...buildConfig, minSdk: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-cyan-500/50 outline-none transition-all appearance-none"
                >
                  <option value="21">API 21 (Lollipop)</option>
                  <option value="24">API 24 (Nougat)</option>
                  <option value="26">API 26 (Oreo)</option>
                  <option value="29">API 29 (Android 10)</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Target SDK</label>
                <select 
                  value={buildConfig.targetSdk}
                  onChange={(e) => setBuildConfig({...buildConfig, targetSdk: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-cyan-500/50 outline-none transition-all appearance-none"
                >
                  <option value="33">API 33 (Android 13)</option>
                  <option value="34">API 34 (Android 14)</option>
                  <option value="35">API 35 (Android 15 Preview)</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase text-gray-500 font-bold">Version</label>
                  <input 
                    type="text"
                    value={buildConfig.versionName}
                    onChange={(e) => setBuildConfig({...buildConfig, versionName: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-cyan-500/50 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase text-gray-500 font-bold">Code</label>
                  <input 
                    type="number"
                    value={buildConfig.versionCode}
                    onChange={(e) => setBuildConfig({...buildConfig, versionCode: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-cyan-500/50 outline-none transition-all"
                  />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="space-y-8">
          {/* Graphic Assets */}
          <GlassCard className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2 text-purple-400">
               <ImageIcon size={20} /> Graphic Assets
            </h2>

            <div className="space-y-6">
              {/* App Icon */}
              <div className="flex items-center gap-6 p-4 rounded-xl border border-dashed border-white/10 bg-white/[0.02]">
                <div className="relative group h-24 w-24 shrink-0 rounded-2xl bg-white/5 flex items-center justify-center overflow-hidden border border-white/10">
                  {assets.icon ? (
                    <img src={assets.icon} alt="App Icon" className="h-full w-full object-cover" />
                  ) : (
                    <Layers className="text-gray-700" size={32} />
                  )}
                  <label className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                    <Upload size={20} className="text-white" />
                    <input type="file" className="hidden" accept="image/*" onChange={handleIconUpload} />
                  </label>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold">App Icon</h4>
                  <p className="text-xs text-gray-500">512x512px .PNG or .JPG</p>
                  <p className="text-[10px] text-cyan-500/70">Recommended for Play Store visibility</p>
                </div>
              </div>

              {/* Screenshots */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500">Phone Screenshots</h4>
                  <span className="text-[10px] text-gray-600">Min 2 Required</span>
                </div>
                <div className="grid grid-cols-4 gap-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-[9/16] rounded-lg border border-dashed border-white/10 bg-white/5 flex items-center justify-center group cursor-pointer hover:border-cyan-500/50 transition-all">
                      <Plus size={20} className="text-gray-700 group-hover:text-cyan-400" />
                    </div>
                  ))}
                </div>
              </div>

              <NeonButton variant="outline" className="w-full">Generate Assets with AI</NeonButton>
            </div>
          </GlassCard>

          {/* AdMob Configuration */}
          <GlassCard className="space-y-6 border-emerald-500/20 bg-emerald-500/[0.02]">
            <h2 className="text-xl font-bold flex items-center gap-2 text-emerald-400">
               <DollarSign size={20} /> AdMob Settings
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">AdMob App ID</label>
                <input 
                  type="text"
                  placeholder="ca-app-pub-xxxxxxxxxxxxxxxx~xxxxxxxxxx"
                  value={admobConfig.appId}
                  onChange={(e) => setAdmobConfig({...admobConfig, appId: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm focus:border-emerald-500/50 outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => setAdmobConfig({...admobConfig, bannerEnabled: !admobConfig.bannerEnabled})}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    admobConfig.bannerEnabled ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-white/5 border-white/5 text-gray-400'
                  }`}
                >
                  <span className="text-sm font-medium">Banner Ads</span>
                  {admobConfig.bannerEnabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>

                <button 
                  onClick={() => setAdmobConfig({...admobConfig, interstitialEnabled: !admobConfig.interstitialEnabled})}
                  className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                    admobConfig.interstitialEnabled ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400' : 'bg-white/5 border-white/5 text-gray-400'
                  }`}
                >
                  <span className="text-sm font-medium">Interstitial Ads</span>
                  {admobConfig.interstitialEnabled ? <ToggleRight size={24} /> : <ToggleLeft size={24} />}
                </button>
              </div>
              
              <NeonButton variant="outline" className="w-full border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10">
                Save AdMob Config
              </NeonButton>
            </div>
          </GlassCard>

          {/* Legal & Policy Generators */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Utility Generators</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassCard className="flex items-start gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-emerald-500/10">
                  <Shield className="text-emerald-400" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">Privacy Policy</h3>
                  <div className="mt-2 flex gap-2">
                    <NeonButton variant="outline" className="text-[10px] py-1 px-3">Generate</NeonButton>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="flex items-start gap-4">
                <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-cyan-500/10">
                  <FileText className="text-cyan-400" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">Terms & Cond</h3>
                  <div className="mt-2 flex gap-2">
                    <NeonButton variant="outline" className="text-[10px] py-1 px-3">Generate</NeonButton>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

