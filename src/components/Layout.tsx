import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Home, Target, Award, ListTodo } from 'lucide-react';

export function Layout() {
  return (
    <div className="min-h-screen bg-background text-on-surface relative pb-24 md:pb-0 md:pl-64">
      {/* Sidebar/Bottom Nav */}
      <nav className="fixed bottom-0 w-full md:w-64 md:h-screen md:left-0 bg-surface-container-lowest/80 backdrop-blur-xl border-t md:border-t-0 md:border-r border-outline-variant/15 z-50 flex md:flex-col p-4 md:p-6 shadow-ambient">
        <div className="hidden md:block mb-10">
          <h1 className="text-2xl font-display font-bold text-primary">Hard Days</h1>
        </div>
        
        <div className="flex w-full justify-around md:justify-start md:flex-col gap-2">
          <NavItem to="/" icon={<Home size={24} />} label="Dashboard" />
          <NavItem to="/habits" icon={<ListTodo size={24} />} label="Hábitos" />
          <NavItem to="/goals" icon={<Target size={24} />} label="Metas" />
          <NavItem to="/challenges" icon={<Award size={24} />} label="Desafios" />
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="p-6 md:p-10 max-w-5xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => 
        `flex flex-col md:flex-row items-center gap-2 p-3 rounded-xl transition-all font-sans text-sm md:text-base ${
          isActive 
            ? 'bg-primary/10 text-primary font-bold' 
            : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
        }`
      }
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
      <span className="md:hidden text-[10px] sm:text-xs mt-1">{label}</span>
    </NavLink>
  );
}
