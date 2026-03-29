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
        text: 'Respire fundo... Recupere o eixo.',
        color: 'text-protocol-blue',
        hex: '#4DCEFF'
      }
    } else if (timeLeft >= 30) {
      return {
        text: 'Calibrando sistema... Foco no agora.',
        color: 'text-protocol-purple',
        hex: '#C766FF'
      }
    } else {
      return {
        text: timeLeft === 0 ? 'Protocolo Concluído.' : 'Controle total. Você está no comando.',
        color: 'text-protocol-green',
        hex: '#33CC33'
      }
    }
  }

  const { text, color, hex } = getPhaseInfo()
  const progress = ((90 - timeLeft) / 90) * 100

  return (
    <div className="protocol-view relative overflow-hidden animate-in fade-in duration-500">
      {/* Neon Progress Bar at top */}
      <div className="fixed top-0 left-0 w-full h-1 bg-white/5 z-50">
        <div 
          className="h-full neon-line transition-all duration-1000 ease-linear shadow-[0_0_15px_currentColor]"
          style={{ 
            width: `${progress}%`,
            backgroundColor: hex,
            color: hex
          }}
        />
      </div>

      <div className="flex flex-col items-center justify-center gap-16 text-center w-full max-w-lg">
        {/* Large Countdown Display */}
        <div className="relative">
          <span 
            className={`text-8xl sm:text-9xl font-bold tabular-nums transition-colors duration-1000 ${color}`}
            style={{ textShadow: `0 0 40px ${hex}44` }}
          >
            {timeLeft.toString().padStart(2, '0')}
          </span>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.5em] text-muted-foreground opacity-50 font-medium">
            Segundos
          </div>
        </div>

        {/* Instructional Text */}
        <div className="min-h-[4rem] flex items-center px-4">
          <p className={`text-xl sm:text-2xl font-light leading-relaxed tracking-tight transition-all duration-1000 ${color}`}>
            {text}
          </p>
        </div>

        {/* Phase Indicator Visualizer */}
        <div className="flex gap-3 pt-8">
          {[90, 60, 30].map((phaseStart) => (
            <div 
              key={phaseStart}
              className={`w-12 h-[2px] transition-all duration-500 ${
                (timeLeft <= phaseStart && timeLeft > phaseStart - 30) || (timeLeft === 0 && phaseStart === 30)
                ? 'bg-current opacity-100 shadow-[0_0_8px_currentColor]' 
                : 'bg-white/10'
              } ${color}`}
            />
          ))}
        </div>
      </div>

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
         <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] transition-colors duration-[2000ms]"
          style={{
            background: `radial-gradient(circle at center, ${hex}08 0%, transparent 60%)`
          }}
         />
      </div>
    </div>
  )
}
