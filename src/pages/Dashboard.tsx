import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Plus, Smartphone, Clock, CheckCircle2, ChevronRight, Activity, Cpu, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { db, auth } from '../lib/firebase';
import { Project } from '../types';
import { GlassCard, NeonButton } from '../components/UI';
import { motion } from 'motion/react';

const data = [
  { name: 'Mon', usage: 120 },
  { name: 'Tue', usage: 300 },
  { name: 'Wed', usage: 150 },
  { name: 'Thu', usage: 480 },
  { name: 'Fri', usage: 220 },
  { name: 'Sat', usage: 320 },
  { name: 'Sun', usage: 600 },
];

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProjects() {
      if (!auth.currentUser) return;
      
      const q = query(
        collection(db, 'projects'),
        where('ownerId', '==', auth.currentUser.uid),
        orderBy('updatedAt', 'desc')
      );
      
      const snapshot = await getDocs(q);
      const projectList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
      setProjects(projectList);
      setLoading(false);
    }
    fetchProjects();
  }, []);

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-gray-400">Welcome back, {auth.currentUser?.displayName || 'Builder'}.</p>
        </div>
        <Link to="/builder">
          <NeonButton className="flex items-center gap-2">
            <Plus size={18} /> New Project
          </NeonButton>
        </Link>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
            <Activity className="text-cyan-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Active Installs</p>
            <p className="text-2xl font-bold">12.4k</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-600/10">
            <Cpu className="text-purple-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Token Usage</p>
            <p className="text-2xl font-bold">4.2k / 10k</p>
          </div>
        </GlassCard>
        <GlassCard className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
            <CreditCard className="text-emerald-400" size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Revenue</p>
            <p className="text-2xl font-bold">$1,240</p>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Projects List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold">Recent Projects</h2>
          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-24 w-full animate-pulse rounded-2xl bg-white/5" />
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="space-y-4">
              {projects.map((p) => (
                <Link key={p.id} to={`/builder/${p.id}`}>
                  <GlassCard className="group flex items-center justify-between hover:border-cyan-500/30">
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5">
                        <Smartphone className="text-gray-400 group-hover:text-cyan-400" size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold">{p.name}</h3>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1"><Clock size={12} /> 2h ago</span>
                          <span className="capitalize">{p.techStack}</span>
                          <span className="flex items-center gap-1 text-emerald-400">
                            <CheckCircle2 size={12} /> {p.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="text-gray-600 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </GlassCard>
                </Link>
              ))}
            </div>
          ) : (
            <GlassCard className="flex flex-col items-center justify-center py-20 text-center">
              <div className="mb-4 rounded-full bg-white/5 p-4">
                <Smartphone className="text-gray-600" size={48} />
              </div>
              <h3 className="text-xl font-bold mb-2">No projects yet</h3>
              <p className="text-gray-400 mb-6 max-w-xs">Start your first app with AI generation by clicking the button below.</p>
              <Link to="/builder">
                <NeonButton>Create First App</NeonButton>
              </Link>
            </GlassCard>
          )}
        </div>

        {/* Analytics Card */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Usage Analytics</h2>
          <GlassCard className="h-[400px] p-0 overflow-hidden">
            <div className="p-6">
              <h3 className="text-sm font-medium text-gray-400">Monthly AI Generation Requests</h3>
              <p className="text-2xl font-bold">1,840</p>
            </div>
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="60%">
                <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="usage" stroke="#06b6d4" fillOpacity={1} fill="url(#colorUsage)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
          
          <GlassCard className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border-cyan-500/20">
            <h3 className="font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-gray-400 mb-4">Get unlimited AI generation, APK signing, and direct Play Store publishing.</p>
            <NeonButton variant="secondary" className="w-full">Upgrade Now</NeonButton>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
