"use client"

import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface LoginGateProps {
  onLogin: () => void
}

export function LoginGate({ onLogin }: LoginGateProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password) {
      onLogin()
    }
  }

  return (
    <div className="protocol-view w-full max-w-md mx-auto animate-in fade-in duration-700">
      <div className="w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold tracking-[0.2em] text-protocol-blue uppercase font-headline">
            Protocolo 90
          </h1>
          <p className="text-xs text-muted-foreground tracking-widest uppercase">
            Sistema de Prontidão Mental
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[10px] uppercase tracking-widest text-muted-foreground ml-1">E-mail</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="NOME@DOMINIO.COM" 
                className="bg-transparent border-border focus:border-protocol-blue transition-all uppercase text-xs"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" dir="auto" className="text-[10px] uppercase tracking-widest text-muted-foreground ml-1">Senha</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="bg-transparent border-border focus:border-protocol-blue transition-all text-xs"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            variant="outline"
            className="w-full border-border hover:border-protocol-blue hover:text-protocol-blue transition-all py-6 text-xs tracking-[0.3em] font-medium"
          >
            ACESSAR PROTOCOLO
          </Button>
        </form>

        <div className="pt-12 flex justify-center opacity-20">
          <div className="w-8 h-px bg-white" />
        </div>
      </div>
    </div>
  )
}
