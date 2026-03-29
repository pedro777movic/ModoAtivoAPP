"use client"

import React, { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Download } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface LoginGateProps {
  onLogin: () => void
}

export function LoginGate({ onLogin }: LoginGateProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstallBtn, setShowInstallBtn] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBtn(true);
    });

    window.addEventListener('appinstalled', () => {
      setShowInstallBtn(false);
      setDeferredPrompt(null);
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShowInstallBtn(false);
    }
    setDeferredPrompt(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Validation with requested credentials
    if (email === 'usuario3470@protocolo.com' && password === 'modoativo1777') {
      onLogin()
    } else {
      toast({
        variant: "destructive",
        title: "ACESSO NEGADO",
        description: "IDENTIFICAÇÃO OU CÓDIGO INVÁLIDO.",
        className: "bg-black border-red-500 text-red-500 font-mono uppercase text-[10px] tracking-widest",
      })
    }
  }

  return (
    <div className="protocol-view w-full max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="w-full space-y-12">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Bio-Interface Logo */}
          <div className="relative w-16 h-16 flex items-center justify-center">
            <div className="absolute inset-0 border-2 border-protocol-blue rounded-full animate-pulse opacity-20" />
            <div className="absolute inset-2 border border-protocol-blue/40 rounded-full" />
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-protocol-blue">
              <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor" fillOpacity="0.8" />
            </svg>
          </div>
          
          <div className="space-y-1">
            <h1 className="text-xl font-bold tracking-[0.4em] text-protocol-blue uppercase glow-blue">
              MODO ATIVO
            </h1>
            <p className="text-[9px] text-muted-foreground tracking-[0.5em] uppercase font-medium">
              Acesso à Bio-Interface
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="space-y-8">
            <div className="space-y-1">
              <Label htmlFor="email" className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground ml-0">Identificação (E-mail)</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="USUARIO@PROTOCOLO.COM" 
                className="input-minimal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="password" dir="auto" className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground ml-0">Código de Acesso</Label>
              <Input 
                id="password" 
                type="password" 
                placeholder="••••••••" 
                className="input-minimal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-4">
            <Button 
              type="submit" 
              variant="outline"
              className="w-full border-white/10 hover:border-protocol-blue hover:text-protocol-blue transition-all py-7 text-[10px] tracking-[0.4em] font-bold animate-pulse-subtle bg-transparent"
            >
              INICIAR SEQUÊNCIA
            </Button>

            {showInstallBtn && (
              <button 
                type="button"
                onClick={handleInstallClick}
                className="w-full flex items-center justify-center gap-2 text-[8px] tracking-[0.3em] text-white/40 hover:text-white transition-colors uppercase py-2"
              >
                <Download size={10} />
                Instalar App no Celular
              </button>
            )}
          </div>
        </form>

        <div className="flex justify-center pt-8">
          <div className="flex gap-1.5">
            <div className="w-1 h-1 bg-protocol-blue rounded-full animate-bounce" />
            <div className="w-1 h-1 bg-protocol-blue/60 rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="w-1 h-1 bg-protocol-blue/30 rounded-full animate-bounce [animation-delay:0.4s]" />
          </div>
        </div>
      </div>
    </div>
  )
}
