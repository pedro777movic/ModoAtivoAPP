"use client"

import React, { useState, useEffect } from 'react'

interface TimerModuleProps {
  onComplete: () => void
}

export function TimerModule({ onComplete }: TimerModuleProps) {
  const [timeLeft, setTimeLeft] = useState(90)
  
  useEffect(() => {
    if (timeLeft <= 0) {
      const timer = setTimeout(() => onComplete(), 2000)
      return () => clearTimeout(timer)
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => Math.max(0, prev - 1))
    }, 1000)

    return () => clearInterval(interval)
  }, [timeLeft, onComplete])

  const getPhaseInfo = () => {
    if (timeLeft >= 60) {
      return {
        text: 'RECUPERAÇÃO DE EIXO: INSPIRE FUNDO',
        colorClass: 'text-protocol-blue',
        glowClass: 'glow-blue',
        hex: '#4DCEFF'
      }
    } else if (timeLeft >= 30) {
      return {
        text: 'CALIBRAÇÃO MENTAL: FOCO NO AGORA',
        colorClass: 'text-protocol-purple',
        glowClass: 'glow-purple',
        hex: '#C766FF'
      }
    } else {
      return {
        text: timeLeft === 0 ? 'PROTOCOLO CONCLUÍDO' : 'DOMÍNIO TOTAL: ESTADO DE FLUXO',
        colorClass: 'text-protocol-green',
        glowClass: 'glow-green',
        hex: '#33CC33'
      }
    }
  }

  const { text, colorClass, glowClass, hex } = getPhaseInfo()
  const progress = ((90 - timeLeft) / 90) * 100

  return (
    <div className="protocol-view relative overflow-hidden animate-in fade-in duration-1000">
      {/* Bio-Bar Progress at top */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-white/5 z-50">
        <div 
          className="h-full transition-all duration-1000 ease-linear shadow-[0_0_20px_currentColor]"
          style={{ 
            width: `${progress}%`,
            backgroundColor: hex,
            color: hex,
            boxShadow: `0 0 15px ${hex}`
          }}
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-12 text-center w-full max-w-lg z-10">
        
        {/* Breathing Pacer (Core Visual) */}
        <div className="relative flex items-center justify-center w-80 h-80 sm:w-96 sm:h-96">
          {/* Breathing Circle */}
          <div 
            className={`absolute inset-0 border rounded-full animate-breathing opacity-30 transition-colors duration-1000`}
            style={{ color: hex }}
          />
          
          {/* Static Reference Circle */}
          <div className="absolute inset-8 border border-white/5 rounded-full" />
          
          {/* Technical Data Rings */}
          <div className="absolute inset-12 border border-dashed border-white/10 rounded-full animate-[spin_60s_linear_infinite]" />

          {/* Large Countdown Display */}
          <div className="relative flex flex-col items-center">
            <span 
              className={`text-8xl sm:text-9xl font-bold tabular-nums transition-all duration-1000 ${colorClass} ${glowClass}`}
            >
              {timeLeft.toString().padStart(2, '0')}
            </span>
            <div className="absolute -bottom-6 text-[9px] uppercase tracking-[0.6em] text-muted-foreground font-bold">
              SEGUNDOS
            </div>
          </div>
        </div>

        {/* Instructional Text */}
        <div className="min-h-[5rem] flex flex-col items-center gap-4 px-6">
          <p className={`text-sm sm:text-base font-medium tracking-[0.2em] transition-all duration-1000 uppercase leading-relaxed max-w-xs ${colorClass} ${glowClass}`}>
            {text}
          </p>
          
          <div className="flex gap-4 pt-4">
            {[90, 60, 30].map((phaseStart) => (
              <div 
                key={phaseStart}
                className={`w-10 h-[2px] transition-all duration-700 ${
                  (timeLeft <= phaseStart && timeLeft > phaseStart - 30) || (timeLeft === 0 && phaseStart === 30)
                  ? 'bg-current opacity-100 scale-x-125' 
                  : 'bg-white/10 scale-x-100'
                } ${colorClass}`}
                style={{ 
                  boxShadow: (timeLeft <= phaseStart && timeLeft > phaseStart - 30) || (timeLeft === 0 && phaseStart === 30) ? `0 0 10px ${hex}` : 'none'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Atmospheric Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Dynamic Background Glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
         <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] transition-colors duration-[3000ms]"
          style={{
            background: `radial-gradient(circle at center, ${hex}12 0%, transparent 50%)`
          }}
         />
      </div>
    </div>
  )
}
