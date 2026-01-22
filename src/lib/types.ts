// Tipos para o sistema de análise de áudio automotivo

export interface AnalysisResult {
  problem: string
  part: string
  urgency: "baixo" | "médio" | "alto"
  guidance: string
  confidence: number
}

export interface CarPart {
  id: string
  name: string
  icon: string
  description: string
  soundCharacteristics: string
  recommendation: string
  audioUrl?: string // Para futura implementação com áudios reais
}

export interface AudioFeatures {
  frequency: number[]
  amplitude: number[]
  duration: number
  pattern: string
}
