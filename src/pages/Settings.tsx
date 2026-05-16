import { Settings as SettingsIcon, CreditCard, Shield, Bell, User, Zap, DollarSign } from 'lucide-react';
import { GlassCard, NeonButton } from '../components/UI';
import { auth } from '../lib/firebase';

export default function Settings() {
  const user = auth.currentUser;

  const plans = [
    { name: 'Hobby', price: '$0', features: ['3 Projects/mo', 'Community Support', 'Basic Exports'] },
    { name: 'Pro', price: '$29', features: ['Unlimited Projects', 'Priority AI Support', 'Signed APK/AAB', 'Play Store Deploy'], active: true },
    { name: 'Vibe Master', price: '$99', features: ['White-label Exports', 'AdMob Integration', 'Custom Firestore Rules', 'Team Collaboration'] },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-gray-400">Manage your profile, subscription, and distribution keys.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <aside className="space-y-1">
          <button className="flex w-full items-center gap-3 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium text-cyan-400">
            <User size={18} /> Profile
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white">
            <CreditCard size={18} /> Billing
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white">
            <Shield size={18} /> Security
          </button>
          <button className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 hover:bg-white/5 hover:text-white">
            <Bell size={18} /> Notifications
          </button>
        </aside>

        <div className="md:col-span-3 space-y-8">
          {/* Profile Section */}
          <GlassCard className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A0A0A]">
                  <User size={40} className="text-gray-600" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold">{user?.displayName || 'Builder Account'}</h3>
                <p className="text-sm text-gray-500">{user?.email}</p>
                <button className="mt-2 text-xs font-bold text-cyan-400 uppercase tracking-wider hover:underline">Change Avatar</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Display Name</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm" defaultValue={user?.displayName || ''} />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Email Address</label>
                <input className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-sm" defaultValue={user?.email || ''} />
              </div>
            </div>
            <NeonButton>Save Changes</NeonButton>
          </GlassCard>

          {/* Subscription Section */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Zap className="text-yellow-400" size={20} /> Subscription Plans
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {plans.map((plan) => (
                <GlassCard key={plan.name} className={plan.active ? 'border-cyan-500/50' : 'border-white/5'}>
                  <div className="flex flex-col h-full">
                    <h3 className="font-bold text-lg">{plan.name}</h3>
                    <div className="flex items-baseline gap-1 mt-1 mb-6">
                      <span className="text-3xl font-bold">{plan.price}</span>
                      <span className="text-gray-500 text-sm">/mo</span>
                    </div>
                    <ul className="space-y-3 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="text-xs text-gray-400 flex items-center gap-2">
                          <div className="h-1 w-1 rounded-full bg-cyan-500" /> {f}
                        </li>
                      ))}
                    </ul>
                    <NeonButton 
                      variant={plan.active ? 'outline' : 'primary'} 
                      className="mt-8 w-full"
                    >
                      {plan.active ? 'Current Plan' : 'Select Plan'}
                    </NeonButton>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Monetization Section */}
          <GlassCard className="bg-gradient-to-br from-emerald-900/10 to-transparent border-emerald-500/20">
             <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <DollarSign className="text-emerald-400" size={20} /> Monetization Dashboard
                  </h3>
                  <p className="text-sm text-gray-400 mt-1">Connect your AdMob or Stripe account to begin earning.</p>
                </div>
                <NeonButton variant="outline" className="border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/10">Configure</NeonButton>
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
