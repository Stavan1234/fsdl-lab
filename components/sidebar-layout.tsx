'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Activity, BarChart3, AlertTriangle, Users, Info, MapPin } from 'lucide-react';

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Overview', icon: Activity },
    { href: '/dashboard', label: 'Public Health Dashboard', icon: BarChart3 },
    { href: '/outbreaks', label: 'Outbreak Reports', icon: AlertTriangle },
    { href: '/resources', label: 'Resource Allocation', icon: Users },
    { href: '/hospitals', label: 'Hospital Directory', icon: MapPin },
    { href: '/about', label: 'About Solapur Health', icon: Info },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-primary text-primary-foreground"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Sidebar */}
      <aside
        className={`${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:relative w-64 h-full bg-sidebar text-sidebar-foreground transition-transform duration-300 z-40 overflow-y-auto`}
      >
        {/* Logo section */}
        <div className="p-6 border-b border-sidebar-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
              <Activity className="text-sidebar-primary-foreground" size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg text-sidebar-primary-foreground">Arogya SMC</h1>
              <p className="text-xs text-sidebar-accent opacity-75">Solapur Health</p>
            </div>
          </Link>
        </div>

        {/* Navigation items */}
        <nav className="p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sidebar-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground transition-colors duration-200"
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-sidebar-accent/10 border-t border-sidebar-border">
          <p className="text-xs text-sidebar-foreground/75">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        {children}
      </main>
    </div>
  );
}
