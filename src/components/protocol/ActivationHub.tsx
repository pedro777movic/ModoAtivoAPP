"use client"

import React from 'react'

interface ActivationHubProps {
  onActivate: () => void
}

export function ActivationHub({ onActivate }: ActivationHubProps) {
  return (
    <div className="protocol-view w-full animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col items-center gap-16 text-center">
        <button 
          onClick={onActivate}
          className="relative group flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72"
        >
          {/* Technical Rings */}
          <div className="absolute inset-0 border border-protocol-blue/30 rounded-full animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-4 border-t border-r border-protocol-blue/20 rounded-full animate-[spin_10s_linear_infinite_reverse]" />
          <div className="absolute inset-8 border-b border-l border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
          
          {/* Main Activation Trigger */}
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-black border border-protocol-blue rounded-full shadow-[0_0_20px_rgba(77,206,255,0.1)] transition-all duration-700 group-hover:scale-105 group-hover:shadow-[0_0_60px_rgba(77,206,255,0.4)] group-active:scale-95 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-protocol-blue/10 to-transparent pointer-events-none" />
            <span className="text-protocol-blue text-[11px] font-bold tracking-[0.4em] max-w-[140px] leading-relaxed uppercase glow-blue">
              ATIVAR SISTEMA
            </span>
          </div>
          
          {/* Scanning Line */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-protocol-blue/50 blur-[2px] translate-y-0 animate-[bounce_5s_ease-in-out_infinite] z-20" />
        </button>

        <div className="space-y-4">
          <p className="text-xl sm:text-2xl font-light text-white tracking-tight uppercase">
            Protocolo de <span className="text-protocol-blue font-medium">Prontidão</span>
          </p>
          <div className="flex flex-col gap-2">
            <p className="text-[10px] text-muted-foreground uppercase tracking-[0.5em] font-semibold">
              SISTEMA: ONLINE
            </p>
            <p className="text-[8px] text-white/20 uppercase tracking-[0.3em]">
              BIO-FEEDBACK CALIBRADO
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
