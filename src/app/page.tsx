"use client"

import React, { useState } from 'react'
import { LoginGate } from '@/components/protocol/LoginGate'
import { ActivationHub } from '@/components/protocol/ActivationHub'
import { TimerModule } from '@/components/protocol/TimerModule'
import { TrainingModule } from '@/components/protocol/TrainingModule'
import { IntelligenceModule } from '@/components/protocol/IntelligenceModule'
import { BottomNav } from '@/components/protocol/BottomNav'

type AppView = 'login' | 'dashboard' | 'protocol' | 'training' | 'intelligence'

export default function Home() {
  const [view, setView] = useState<AppView>('login')

  const handleLogin = () => {
    setView('dashboard')
  }

  const handleActivate = () => {
    setView('protocol')
  }

  const handleProtocolComplete = () => {
    setView('dashboard')
  }

  return (
    <main className="min-h-screen bg-black overflow-x-hidden selection:bg-protocol-blue selection:text-black pb-20">
      {view === 'login' ? (
        <LoginGate onLogin={handleLogin} />
      ) : (
        <>
          {view === 'dashboard' && (
            <ActivationHub onActivate={handleActivate} />
          )}
          
          {view === 'protocol' && (
            <TimerModule onComplete={handleProtocolComplete} />
          )}

          {view === 'training' && (
            <TrainingModule />
          )}

          {view === 'intelligence' && (
            <IntelligenceModule />
          )}

          <BottomNav currentView={view} setView={setView} />
        </>
      )}

      {/* Decorative corner elements */}
      <div className="fixed top-4 left-4 w-4 h-4 border-t border-l border-white/10 pointer-events-none z-50" />
      <div className="fixed top-4 right-4 w-4 h-4 border-t border-r border-white/10 pointer-events-none z-50" />
      <div className="fixed bottom-24 left-4 w-4 h-4 border-b border-l border-white/10 pointer-events-none z-50" />
      <div className="fixed bottom-24 right-4 w-4 h-4 border-b border-r border-white/10 pointer-events-none z-50" />
    </main>
  )
}
