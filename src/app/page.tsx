"use client"

import React, { useState } from 'react'
import { LoginGate } from '@/components/protocol/LoginGate'
import { ActivationHub } from '@/components/protocol/ActivationHub'
import { TimerModule } from '@/components/protocol/TimerModule'

type AppView = 'login' | 'dashboard' | 'protocol'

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
    <main className="min-h-screen bg-black overflow-x-hidden selection:bg-protocol-blue selection:text-black">
      {view === 'login' && (
        <LoginGate onLogin={handleLogin} />
      )}
      
      {view === 'dashboard' && (
        <ActivationHub onActivate={handleActivate} />
      )}
      
      {view === 'protocol' && (
        <TimerModule onComplete={handleProtocolComplete} />
      )}

      {/* Decorative corner elements (tech aesthetic) */}
      <div className="fixed top-4 left-4 w-4 h-4 border-t border-l border-white/10 pointer-events-none" />
      <div className="fixed top-4 right-4 w-4 h-4 border-t border-r border-white/10 pointer-events-none" />
      <div className="fixed bottom-4 left-4 w-4 h-4 border-b border-l border-white/10 pointer-events-none" />
      <div className="fixed bottom-4 right-4 w-4 h-4 border-b border-r border-white/10 pointer-events-none" />
    </main>
  )
}
