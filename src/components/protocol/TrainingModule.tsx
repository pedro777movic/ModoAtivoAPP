"use client"

import React, { useState, useEffect, useCallback } from 'react'
import { Info, CheckCircle2, Play, Square, ShieldCheck } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog"

export function TrainingModule() {
  const [isActive, setIsActive] = useState(false)
  const [phase, setPhase] = useState<'contract' | 'relax'>('relax')
  const [timeLeft, setTimeLeft] = useState(5)
  const [reps, setReps] = useState(0)
  const [completed, setCompleted] = useState(false)

  const REPS_GOAL = 10

  const triggerVibration = useCallback((type: 'contract' | 'relax' | 'stop') => {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      if (type === 'contract') {
        // Vibração contínua para contração (simulada por um pulso longo)
        navigator.vibrate(5000)
      } else if (type === 'relax') {
        // Interrompe a vibração
        navigator.vibrate(0)
      } else {
        navigator.vibrate(0)
      }
    }
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    
    if (isActive && !completed) {
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const nextPhase = phase === 'contract' ? 'relax' : 'contract'
            
            if (phase === 'contract') {
              const nextReps = reps + 1
              setReps(nextReps)
              if (nextReps >= REPS_GOAL) {
                setCompleted(true)
                setIsActive(false)
                triggerVibration('stop')
                return 0
              }
            }

            setPhase(nextPhase)
            triggerVibration(nextPhase)
            return 5
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => clearInterval(interval)
  }, [isActive, phase, reps, completed, triggerVibration])

  const toggleTraining = () => {
    if (completed) {
      setReps(0)
      setCompleted(false)
    }

    if (!isActive) {
      setPhase('contract')
      triggerVibration('contract')
      setTimeLeft(5)
    } else {
      triggerVibration('stop')
    }
    setIsActive(!isActive)
  }

  return (
    <div className="protocol-view w-full animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col items-center gap-10 text-center w-full max-w-md">
        
        {/* Header with Info Button */}
        <div className="w-full flex justify-between items-center px-6">
          <div className="text-left">
            <h2 className="text-protocol-blue text-[10px] font-bold tracking-[0.5em] uppercase glow-blue">
              TREINO DE BASE (PC)
            </h2>
            <p className="text-white/40 text-[7px] tracking-[0.3em] uppercase">
              SISTEMA DE FREIO BIOLÓGICO
            </p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <button className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-protocol-blue transition-colors group">
                <Info size={14} className="text-white/40 group-hover:text-protocol-blue transition-colors" />
              </button>
            </DialogTrigger>
            <DialogContent className="bg-black border-protocol-blue/30 text-white max-w-[90vw] sm:max-w-md rounded-none">
              <DialogHeader>
                <DialogTitle className="text-protocol-blue tracking-[0.2em] font-bold uppercase text-sm mb-4">A CIÊNCIA DO CONTROLE</DialogTitle>
                <DialogDescription className="text-white/70 text-xs leading-relaxed space-y-4">
                  <p>
                    O músculo <span className="text-protocol-blue font-bold">PC (Pubococcígeo)</span> funciona como o verdadeiro freio biológico do seu corpo.
                  </p>
                  <p>
                    Treiná-lo permite dominar o reflexo de ejaculação e aumentar a pressão sanguínea local para performance e rigidez máxima.
                  </p>
                  <p className="bg-white/5 p-3 border-l-2 border-protocol-blue italic">
                    Dica: Imagine que você está tentando interromper o fluxo de urina. Não prenda a respiração nem contraia o abdômen.
                  </p>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>

        {/* Training Pacer */}
        <div className="relative flex items-center justify-center w-64 h-64">
          {/* Animated Background Rings */}
          <div className="absolute inset-0 border border-white/5 rounded-full" />
          <div className={`absolute inset-4 border border-dashed border-white/10 rounded-full ${isActive ? 'animate-[spin_20s_linear_infinite]' : ''}`} />
          
          {/* Main Visual Circle */}
          <div 
            className={`absolute inset-0 border-2 rounded-full transition-all duration-1000 ${
              isActive 
                ? phase === 'contract' 
                  ? 'scale-100 border-protocol-blue shadow-[0_0_50px_rgba(77,206,255,0.4)]' 
                  : 'scale-90 border-white/10 opacity-30'
                : 'scale-90 border-white/10'
            }`} 
          />
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            {completed ? (
              <CheckCircle2 size={48} className="text-protocol-green animate-bounce" />
            ) : (
              <>
                <span className={`text-6xl font-bold tabular-nums transition-colors duration-500 ${
                  isActive && phase === 'contract' ? 'text-protocol-blue glow-blue' : 'text-white/40'
                }`}>
                  {isActive ? timeLeft : '--'}
                </span>
                <span className="text-[8px] font-bold tracking-[0.4em] uppercase opacity-50">
                  {isActive ? (phase === 'contract' ? 'CONTRAIR' : 'RELAXAR') : 'AGUARDANDO'}
                </span>
              </>
            )}
          </div>
        </div>

        {/* Dynamic Instructions */}
        <div className="min-h-[3rem] flex items-center justify-center px-8">
          {completed ? (
            <p className="text-protocol-green text-[10px] font-bold tracking-[0.4em] uppercase">
              TREINO CONCLUÍDO COM SUCESSO
            </p>
          ) : isActive ? (
            <p className={`text-[9px] font-bold tracking-[0.3em] uppercase transition-all duration-500 ${
              phase === 'contract' ? 'text-protocol-blue' : 'text-white/60'
            }`}>
              {phase === 'contract' 
                ? 'APERTE E SEGURE (COMO SE FOSSE PARAR O XIXI)' 
                : 'SOLTE COMPLETAMENTE O MÚSCULO'}
            </p>
          ) : (
            <p className="text-white/20 text-[9px] font-bold tracking-[0.3em] uppercase">
              PRONTO PARA INICIAR A SEQUÊNCIA?
            </p>
          )}
        </div>

        {/* Progress Stats */}
        <div className="grid grid-cols-2 gap-8 w-full px-10">
          <div className="flex flex-col items-center gap-1">
            <span className="text-white/20 text-[8px] tracking-[0.2em] uppercase font-bold text-center">Progresso</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold text-white tracking-widest">{reps}</span>
              <span className="text-[10px] text-white/30 font-medium">/ {REPS_GOAL}</span>
            </div>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-white/20 text-[8px] tracking-[0.2em] uppercase font-bold">Status</span>
            <span className={`text-[9px] font-bold tracking-widest uppercase flex items-center gap-2 ${
              isActive ? 'text-protocol-blue animate-pulse' : completed ? 'text-protocol-green' : 'text-white/40'
            }`}>
              <div className={`w-1 h-1 rounded-full ${isActive ? 'bg-protocol-blue shadow-[0_0_5px_#4DCEFF]' : completed ? 'bg-protocol-green' : 'bg-white/20'}`} />
              {isActive ? 'TREINANDO' : completed ? 'FINALIZADO' : 'EM ESPERA'}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={toggleTraining}
          className={`group relative w-full py-6 border transition-all duration-500 overflow-hidden flex items-center justify-center gap-3 ${
            isActive 
              ? 'border-white/10 text-white/60 hover:border-red-500/50 hover:text-red-500' 
              : 'border-protocol-blue text-protocol-blue bg-protocol-blue/5'
          }`}
        >
          {isActive ? (
            <>
              <Square size={12} fill="currentColor" />
              <span className="relative z-10 text-[10px] font-bold tracking-[0.5em] uppercase">
                INTERROMPER SESSÃO
              </span>
            </>
          ) : (
            <>
              <Play size={12} fill="currentColor" />
              <span className="relative z-10 text-[10px] font-bold tracking-[0.5em] uppercase">
                {completed ? 'REINICIAR TREINO' : 'INICIAR SÉRIE'}
              </span>
            </>
          )}
        </button>

      </div>

      {/* Atmospheric Background Element */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(77,206,255,0.1)_0%,transparent_70%)]" />
      </div>
    </div>
  )
}
