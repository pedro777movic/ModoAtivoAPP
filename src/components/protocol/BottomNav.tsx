"use client"

import React from 'react'
import { Zap, Activity, Brain } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BottomNavProps {
  currentView: string
  setView: (view: any) => void
}

export function BottomNav({ currentView, setView }: BottomNavProps) {
  const tabs = [
    { id: 'dashboard', label: 'PROTOCOLO', icon: Zap, color: 'text-protocol-blue' },
    { id: 'training', label: 'TREINO', icon: Activity, color: 'text-protocol-neon' },
    { id: 'intelligence', label: 'INTEL', icon: Brain, color: 'text-protocol-purple' }
  ]

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-black/80 backdrop-blur-xl border-t border-white/5 z-50 px-6 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-20 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = currentView === tab.id || (tab.id === 'dashboard' && currentView === 'protocol')
          
          return (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={cn(
                "relative flex flex-col items-center gap-1.5 transition-all duration-500 group",
                isActive ? "opacity-100" : "opacity-30 hover:opacity-60"
              )}
            >
              <div className={cn(
                "p-2 rounded-full transition-all duration-500",
                isActive && "bg-white/5 shadow-[0_0_15px_rgba(255,255,255,0.05)]"
              )}>
                <Icon 
                  size={20} 
                  className={cn(
                    "transition-all duration-500",
                    isActive ? tab.color : "text-white"
                  )} 
                />
              </div>
              <span className={cn(
                "text-[7px] font-bold tracking-[0.3em] uppercase transition-all duration-500",
                isActive ? "text-white" : "text-white/50"
              )}>
                {tab.label}
              </span>
              
              {isActive && (
                <div className={cn(
                  "absolute -top-1 w-1 h-1 rounded-full animate-pulse",
                  tab.color.replace('text-', 'bg-')
                )} />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
