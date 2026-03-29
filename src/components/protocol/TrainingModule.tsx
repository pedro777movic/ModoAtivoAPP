
"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { ShieldCheck, Activity } from 'lucide-react'

export function TrainingModule() {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<'contract' | 'relax'>('relax')
  const [timeLeft, setTimeLeft] = useState(5)
  const [sets, setSets] = useState(0)

  const triggerVibration = useCallback((type: 'contract' | 'relax') => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      if (type === 'contract') {
        // Vibração contínua para contração
        navigator.vibrate(2000)
      } else {
        // Pulsos para relaxamento
        navigator.vibrate([100, 50, 100, 50, 100])
      }
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    
    if (isActive) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const nextPhase = phase === 'contract' ? 'relax' : 'contract'
            setPhase(nextPhase)
            triggerVibration(nextPhase)
            if (nextPhase === 'relax') setSets(s => s + 1)
            return 5
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, phase, triggerVibration])

  const toggleTraining = () => {
    if (!isActive) {
      setPhase('contract')
      triggerVibration('contract')
      setTimeLeft(5)
    }
    setIsActive(!isActive)
  }

  return (
    <div className="protocol-view w-full animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col items-center gap-12 text-center w-full max-w-md">
        
        <div className="space-y-2">
          <h2 className="text-protocol-neon text-[10px] font-bold tracking-[0.5em] uppercase glow-green">
            CONTROLE FÍSICO
          </h2>
          <p className="text-white/40 text-[8px] tracking-[0.3em] uppercase">
            BIO-FEEDBACK HÁPTICO ATIVO
          </p>
        </div>

        {/* Training Pacer */}
        <div className="relative flex items-center justify-center w-64 h-64">
          <div 
            className={`absolute inset-0 border-2 rounded-full transition-all duration-1000 ${
              isActive 
                ? phase === 'contract' 
                  ? 'scale-75 border-protocol-blue shadow-[0_0_30px_rgba(77,206,255,0.3)]' 
                  : 'scale-110 border-protocol-neon shadow-[0_0_30px_rgba(26,232,198,0.3)]'
                : 'scale-100 border-white/10'
            }`} 
          />
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className={`text-5xl font-bold tabular-nums transition-colors duration-500 ${
              phase === 'contract' ? 'text-protocol-blue' : 'text-protocol-neon'
            }`}>
              {timeLeft}
            </span>
            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">
              {phase === 'contract' ? 'CONTRAIR' : 'RELAXAR'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 w-full px-8">
          <div className="flex flex-col items-center gap-1">
            <span className="text-white/20 text-[8px] tracking-[0.2em] uppercase">Séries</span>
            <span className="text-xl font-bold text-white tracking-widest">{sets}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-white/20 text-[8px] tracking-[0.2em] uppercase">Status</span>
            <span className={`text-[9px] font-bold tracking-widest uppercase ${isActive ? 'text-protocol-neon animate-pulse' : 'text-white/40'}`}>
              {isActive ? 'EM EXECUÇÃO' : 'STANDBY'}
            </span>
          </div>
        </div>

        <button 
          onClick={toggleTraining}
          className={`group relative px-12 py-4 border transition-all duration-500 overflow-hidden ${
            isActive ? 'border-red-500/50 text-red-500' : 'border-protocol-neon text-protocol-neon'
          }`}
        >
          <div className={`absolute inset-0 opacity-10 ${isActive ? 'bg-red-500' : 'bg-protocol-neon'}`} />
          <span className="relative z-10 text-[10px] font-bold tracking-[0.4em] uppercase">
            {isActive ? 'INTERROMPER' : 'INICIAR TREINO'}
          </span>
        </button>

      </div>

      {/* Atmospheric BG */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,232,198,0.2)_0%,transparent_70%)]" />
      </div>
    </div>
  )
}
