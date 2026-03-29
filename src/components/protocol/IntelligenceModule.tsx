"use client"

import React, { useState, useEffect } from 'react'
import { Brain, Zap, CheckCircle2, ChevronRight, BookOpen, Atom, Trophy } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'

interface Study {
  id: string
  title: string
  subtitle: string
  icon: React.ElementType
  content: string[]
  technicalTerms: string[]
  buttonText: string
}

const STUDIES: Study[] = [
  {
    id: 'amygdala',
    title: 'O Sequestro da Amígdala: Por que o corpo trava?',
    subtitle: 'MECANISMOS DE PERDA DE CONTROLE',
    icon: Brain,
    buttonText: 'ENTENDI O MECANISMO',
    technicalTerms: ['AMÍGDALA', 'CÓRTEX PRÉ-FRONTAL', 'ADRENALINA', 'CORTISOL', 'INVASÃO BIOLÓGICA', 'RESPIRAÇÃO QUADRADA', 'RESET QUÍMICO'],
    content: [
      'A AMÍGDALA é o centro de alarme do seu cérebro. Quando você sente pressão ou medo de falhar, ela interpreta isso como uma ameaça mortal e assume o comando total.',
      'O SEQUESTRO: A Amígdala desativa o seu CÓRTEX PRÉ-FRONTAL, a parte racional e de controle da sua biologia.',
      'REAÇÃO EM CADEIA: O corpo libera uma descarga massiva de ADRENALINA e CORTISOL instantaneamente.',
      'FUGA DE SANGUE: O sangue é direcionado para os grandes músculos para você "fugir", deixando a região pélvica sem a irrigação necessária para a performance.',
      'O PROTOCOLO DE 90 SEGUNDOS: Não é apenas "calma mental", é uma verdadeira INVASÃO BIOLÓGICA no sistema.',
      'RESPIRAÇÃO QUADRADA: Força o batimento cardíaco a reduzir, enviando um sinal mecânico para a Amígdala de que o perigo passou.',
      'RESET QUÍMICO: Ao retomar o controle da respiração, você força o CÓRTEX a "ligar" novamente, retomando o comando do fluxo sanguíneo.'
    ]
  },
  {
    id: 'flow',
    title: 'Mecânica do Fluxo: A Válvula de Retenção',
    subtitle: 'ENGENHARIA HIDRÁULICA DO CONTROLE',
    icon: Atom,
    buttonText: 'DOMINAR TÉCNICA',
    technicalTerms: ['VÁLVULA', 'RETENÇÃO', 'PRESSÃO', 'MÚSCULO PC', 'VALSALVA', 'HIDRÁULICA', 'ERRO COMUM'],
    content: [
      'O CONCEITO: VÁLVULA DE RETENÇÃO. Para manter a performance, seu corpo precisa de duas coisas: Entrada de sangue e Retenção de saída.',
      'O problema da maioria dos homens não é a falta de fluxo, mas sim a "fuga" prematura do sangue por falta de pressão mecânica.',
      'A LEI DE PRESSÃO: No enchimento, as artérias se dilatam. A Trava ocorre quando o MÚSCULO PC atua como uma braçadeira física em torno das veias de saída.',
      'O Ciclo: Se o MÚSCULO PC está fraco ou fadigado pela ansiedade, a VÁLVULA vaza. O resultado é a perda imediata de rigidez.',
      'ERRO COMUM: PRESSÃO ABDOMINAL. Muitos homens, ao tentar segurar o controle, prendem a respiração e contraem o abdômen (manobra de VALSALVA).',
      'Isso aumenta a pressão intrabdominal, que ironicamente empurra o sangue para fora da região pélvica.',
      'A Correção: Você deve manter o abdômen relaxado e a respiração fluida, isolando apenas a contração na base.',
      'A PRÁTICA DE ELITE: O treino que você faz no Pilar 2 deste app não é para hipertrofia, é para tônus de retenção.',
      'Controle não é força bruta, é precisão HIDRÁULICA. Aprenda a isolar o freio e você dominará o motor.'
    ]
  },
  {
    id: 'biochem',
    title: 'Bioquímica do Sucesso: Dopamina vs. Performance',
    subtitle: 'O JOGO DA RECOMPENSA QUÍMICA',
    icon: Zap,
    buttonText: 'DOMINAR SISTEMA',
    technicalTerms: ['DOPAMINA', 'PICO DOPAMINÉRGICO', 'HOMEOSTASE', 'COMANDO CONSCIENTE', 'CÓRTEX PRÉ-FRONTAL', 'MÚSCULO PC', 'MICRO-RESETS'],
    content: [
      'A DOPAMINA é o neurotransmissor da antecipação e do prazer. Sem ela, não há desejo. Mas, em excesso, ela se torna o seu maior inimigo.',
      'O PICO DOPAMINÉRGICO descontrolado é o que causa o "curto-circuito" biológico e a perda de comando total do sistema.',
      'O MECANISMO DO ATROPELO: O cérebro busca a recompensa rápida, gerando uma pressa química que ignora o controle físico.',
      'ANSIEDADE DOPAMINÉRGICA: Quando a dopamina sobe rápido demais, ela "frita" os circuitos de paciência do CÓRTEX PRÉ-FRONTAL.',
      'A QUEBRA DO PROTOCOLO: Sob um PICO, o corpo ignora o freio MÚSCULO PC e acelera o motor até o limite.',
      'A ESTRATÉGIA: HOMEOSTASE. O objetivo do biohacker não é eliminar a dopamina, mas manter o COMANDO CONSCIENTE.',
      'GERENCIAMENTO DE RECOMPENSA: Aprender a apreciar o "trajeto" e não apenas o "destino" final.',
      'PAUSAS DE MICRO-RESETS: Use pequenas ancoragens de respiração para "limpar" o excesso de dopamina e baixar a pressão química.',
      'O BIOHACKER DE ELITE: Ele usa a dopamina a seu favor para manter a motivação e o foco, mas nunca se torna escravo dela.'
    ]
  }
]

export function IntelligenceModule() {
  const [readStudies, setReadStudies] = useState<string[]>([])
  const [openStudyId, setOpenStudyId] = useState<string | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    const saved = localStorage.getItem('ma-protocol-read-studies')
    if (saved) {
      setReadStudies(JSON.parse(saved))
    }
  }, [])

  const markAsRead = (id: string) => {
    const isFirstTimeRead = !readStudies.includes(id)
    const newRead = [...new Set([...readStudies, id])]
    setReadStudies(newRead)
    localStorage.setItem('ma-protocol-read-studies', JSON.stringify(newRead))
    setOpenStudyId(null)

    if (isFirstTimeRead && newRead.length === STUDIES.length) {
      setTimeout(() => {
        toast({
          title: "HUB DE INTELIGÊNCIA CONCLUÍDO",
          description: "VOCÊ AGORA TEM AS FERRAMENTAS DE UM ELITE.",
          className: "bg-black border-protocol-green text-protocol-green font-mono tracking-widest uppercase text-[10px]",
        })
      }, 500)
    }
  }

  return (
    <div className="protocol-view w-full animate-in fade-in zoom-in-95 duration-700">
      <div className="flex flex-col gap-10 w-full max-w-md">
        
        <div className="flex flex-col gap-2 px-6">
          <h2 className="text-protocol-purple text-[10px] font-bold tracking-[0.5em] uppercase glow-purple">
            INTELLIGENCE HUB
          </h2>
          <p className="text-white/40 text-[7px] tracking-[0.3em] uppercase">
            ESTUDOS DE BIOHACKING DE ELITE
          </p>
        </div>

        <div className="flex flex-col gap-4 px-4">
          {STUDIES.map((study) => {
            const Icon = study.icon
            const isRead = readStudies.includes(study.id)
            
            return (
              <Dialog key={study.id} open={openStudyId === study.id} onOpenChange={(open) => setOpenStudyId(open ? study.id : null)}>
                <DialogTrigger asChild>
                  <button className={cn(
                    "group relative flex items-center justify-between p-5 bg-white/5 border transition-all duration-500 hover:bg-white/10 overflow-hidden",
                    isRead ? "border-protocol-green/40" : "border-white/10 hover:border-protocol-purple/50"
                  )}>
                    <div className="flex items-center gap-5">
                      <div className={cn(
                        "p-3 rounded-full transition-all duration-500",
                        isRead ? "bg-protocol-green/10 text-protocol-green" : "bg-protocol-purple/10 text-protocol-purple"
                      )}>
                        <Icon size={18} />
                      </div>
                      <div className="flex flex-col items-start text-left gap-1">
                        <span className="text-[10px] font-bold text-white group-hover:text-protocol-purple transition-colors duration-300">
                          {study.title}
                        </span>
                        <span className="text-[7px] tracking-[0.2em] text-white/30 uppercase">
                          {study.subtitle}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {isRead && (
                        <CheckCircle2 size={12} className="text-protocol-green animate-in zoom-in" />
                      )}
                      <ChevronRight size={14} className="text-white/20 group-hover:text-protocol-purple transition-all group-hover:translate-x-1" />
                    </div>

                    <div className={cn(
                      "absolute bottom-0 left-0 h-[1px] transition-all duration-700",
                      isRead ? "bg-protocol-green w-full" : "bg-protocol-purple w-0 group-hover:w-full"
                    )} />
                  </button>
                </DialogTrigger>
                
                <DialogContent className="bg-black border-protocol-purple/30 text-white max-w-[100vw] h-[100dvh] rounded-none p-0 flex flex-col">
                  <DialogHeader className="p-6 border-b border-white/5 bg-black/50 backdrop-blur-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-protocol-purple/10 rounded-full text-protocol-purple">
                        <Icon size={14} />
                      </div>
                      <span className="text-protocol-purple text-[8px] font-bold tracking-[0.4em] uppercase">MÓDULO DE INTELIGÊNCIA</span>
                    </div>
                    <DialogTitle className="text-white text-lg font-bold leading-tight tracking-tight uppercase">
                      {study.title}
                    </DialogTitle>
                  </DialogHeader>
                  
                  <ScrollArea className="flex-1 p-6">
                    <div className="space-y-8 pb-32">
                      <div className="space-y-6">
                        {study.content.map((paragraph, idx) => (
                          <div key={idx} className="flex gap-4 items-start animate-in slide-in-from-left-4 duration-500" style={{ animationDelay: `${idx * 100}ms` }}>
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-protocol-purple/50 flex-shrink-0" />
                            <p className="text-white/70 text-sm leading-relaxed tracking-wide">
                              {paragraph.split(' ').map((word, wIdx) => {
                                const cleanWord = word.toUpperCase().replace(/[,.:()]/g, '')
                                
                                // Red highlight for Erro Comum and Valsalva
                                if (cleanWord.includes('ERRO') || cleanWord.includes('VALSALVA')) {
                                  return <span key={wIdx} className="text-red-500 font-bold shadow-[0_0_10px_rgba(239,68,68,0.5)]">{word} </span>
                                }

                                if (study.technicalTerms.some(term => cleanWord.includes(term))) {
                                  return <span key={wIdx} className="text-protocol-purple font-bold glow-purple">{word} </span>
                                }
                                return word + ' '
                              })}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-protocol-purple/5 border-l-2 border-protocol-purple animate-in fade-in duration-1000">
                        <p className="text-[9px] text-protocol-purple font-bold tracking-[0.2em] uppercase mb-1">Nota do Biohacker</p>
                        <p className="text-[11px] text-white/50 italic">
                          {study.id === 'flow' 
                            ? "Controle não é força bruta, é precisão hidráulica. Aprenda a isolar o freio e você dominará o motor."
                            : study.id === 'amygdala' 
                              ? "Regra de Ouro: Se você não controla sua respiração, você não controla seu corpo. Se não controla seu corpo, você perde o poder." 
                              : "Quem tem pressa pela recompensa, entrega o controle. Quem domina a química, domina o tempo."}
                        </p>
                      </div>
                    </div>
                  </ScrollArea>

                  <div className="fixed bottom-0 left-0 w-full p-6 bg-black/80 backdrop-blur-xl border-t border-white/5">
                    <button
                      onClick={() => markAsRead(study.id)}
                      className={cn(
                        "w-full py-5 text-[10px] font-bold tracking-[0.4em] uppercase transition-all duration-500 flex items-center justify-center gap-3",
                        isRead 
                          ? "bg-protocol-green/10 text-protocol-green border border-protocol-green/30" 
                          : "bg-protocol-purple/10 text-protocol-purple border border-protocol-purple hover:bg-protocol-purple hover:text-black"
                      )}
                    >
                      {isRead ? (
                        <>
                          <CheckCircle2 size={14} />
                          CONTEÚDO ABSORVIDO
                        </>
                      ) : (
                        <>
                          <BookOpen size={14} />
                          {study.buttonText}
                        </>
                      )}
                    </button>
                  </div>
                </DialogContent>
              </Dialog>
            )
          })}
        </div>

        <div className="px-10 py-6 text-center space-y-4">
          <div className="flex justify-center items-center gap-4">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-white/10" />
            {readStudies.length === STUDIES.length ? (
              <Trophy size={20} className="text-protocol-green animate-bounce" />
            ) : (
              <Brain size={20} className="text-white/10" />
            )}
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-white/10" />
          </div>
          <p className={cn(
            "text-[8px] uppercase tracking-[0.3em] leading-relaxed transition-colors duration-1000",
            readStudies.length === STUDIES.length ? "text-protocol-green font-bold" : "text-white/20"
          )}>
            {readStudies.length === STUDIES.length 
              ? "HUB DE INTELIGÊNCIA CONCLUÍDO. VOCÊ AGORA TEM AS FERRAMENTAS DE UM ELITE."
              : "O CONHECIMENTO É O PRIMEIRO PASSO PARA O DOMÍNIO DA BIOLOGIA HUMANA."}
          </p>
        </div>
      </div>
    </div>
  )
}
