import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Settings, 
  LogOut, 
  Layers, 
  Smartphone, 
  SmartphoneNfc,
  Rocket
} from 'lucide-react';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';

export default function Sidebar() {
  const location = useLocation();
  
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: PlusCircle, label: 'New Project', path: '/builder' },
    { icon: Layers, label: 'My Apps', path: '/apps' },
    { icon: SmartphoneNfc, label: 'Distribution', path: '/distribution' },
    { icon: Rocket, label: 'Monetization', path: '/monetization' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-white/10 bg-[#0A0A0A] p-6">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600">
          <Smartphone className="text-black" size={24} />
        </div>
        <h1 className="text-xl font-bold tracking-tight">VibeCraft AI</h1>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors",
              location.pathname === item.path 
                ? "bg-white/10 text-cyan-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]" 
                : "text-gray-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon size={20} />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="absolute bottom-10 left-6 right-6">
        <button
          onClick={() => auth.signOut()}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-500"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
