"use client"

import { Card } from "@/components/ui/card"
import { Lightbulb, Volume2, Clock, MapPin } from "lucide-react"

export function RecordingTips() {
  const tips = [
    {
      icon: <Volume2 className="w-5 h-5" />,
      title: "Ambiente Silencioso",
      description: "Grave em um local com pouco ruído externo para melhor análise"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: "Proximidade",
      description: "Aproxime o celular da fonte do barulho (motor, roda, etc.)"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Duração Ideal",
      description: "Grave por 5-10 segundos para capturar bem o som"
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: "Condições Normais",
      description: "Grave com o carro em condições normais de uso (não acelere demais)"
    }
  ]

  return (
    <Card className="bg-cyan-500/10 border-cyan-500/30 p-6 space-y-4">
      <div className="flex items-center gap-2 text-cyan-400">
        <Lightbulb className="w-6 h-6" />
        <h3 className="font-bold text-lg">Dicas para Melhor Análise</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div key={index} className="flex gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              {tip.icon}
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm mb-1">
                {tip.title}
              </h4>
              <p className="text-gray-400 text-xs">
                {tip.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
