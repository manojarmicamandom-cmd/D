import { Bell, Search, User } from 'lucide-react';
import { auth } from '../lib/firebase';

export default function Navbar() {
  const user = auth.currentUser;

  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-white/10 bg-[#050505]/80 px-8 backdrop-blur-md">
      <div className="flex w-96 items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-2">
        <Search size={18} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search projects..." 
          className="bg-transparent text-sm outline-none placeholder:text-gray-500 w-full"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-gray-400 transition-colors hover:text-white">
          <Bell size={20} />
          <span className="absolute -right-1 -top-1 block h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
        </button>
        
        <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 pl-4 pr-1 py-1">
          <span className="text-sm font-medium text-gray-300">{user?.displayName || 'User'}</span>
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 p-[1px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0A0A0A]">
              {user?.photoURL ? (
                <img src={user.photoURL} alt="Avatar" className="h-full w-full rounded-full" />
              ) : (
                <User size={16} />
              ) }
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
