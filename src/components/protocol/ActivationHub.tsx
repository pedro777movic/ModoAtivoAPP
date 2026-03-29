"use client"

import React from 'react'

interface ActivationHubProps {
  onActivate: () => void
}

export function ActivationHub({ onActivate }: ActivationHubProps) {
  return (
    <div className="protocol-view w-full animate-in zoom-in-95 fade-in duration-500">
      <div className="flex flex-col items-center gap-12 text-center">
        <button 
          onClick={onActivate}
          className="relative group flex items-center justify-center w-64 h-64 sm:w-72 sm:h-72"
        >
          {/* External decorative rings */}
          <div className="absolute inset-0 border border-protocol-blue/20 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-4 border border-protocol-blue/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Main Button */}
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center bg-black border border-protocol-blue rounded-full shadow-[0_0_30px_rgba(77,206,255,0.2)] transition-all duration-500 group-hover:scale-105 group-active:scale-95 group-hover:shadow-[0_0_50px_rgba(77,206,255,0.4)] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-protocol-blue/5 to-transparent pointer-events-none" />
            <span className="text-protocol-blue text-sm font-bold tracking-[0.25em] max-w-[120px] leading-relaxed">
              ATIVAR MODO ATIVO
            </span>
          </div>
          
          {/* Inner scan line effect */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-protocol-blue/30 blur-sm translate-y-0 animate-[bounce_4s_ease-in-out_infinite]" />
        </button>

        <div className="space-y-2">
          <p className="text-xl sm:text-2xl font-light text-white tracking-tight">
            Prontidão instantânea em 90 segundos
          </p>
          <p className="text-[10px] text-muted-foreground uppercase tracking-[0.4em] font-medium">
            STATUS: SISTEMA PRONTO
          </p>
        </div>
      </div>
    </div>
  )
}
