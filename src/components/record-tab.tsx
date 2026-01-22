"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Mic, Square, Loader2, AlertCircle, CheckCircle, AlertTriangle } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { RecordingTips } from "@/components/recording-tips"
import { useAudioRecorder } from "@/hooks/use-audio-recorder"
import { analyzeAudio } from "@/lib/audio-analyzer"
import type { AnalysisResult } from "@/lib/types"

export function RecordTab() {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  
  const {
    isRecording,
    recordingTime,
    audioBlob,
    error: recordingError,
    startRecording,
    stopRecording,
    resetRecording,
  } = useAudioRecorder()

  // Analisa o áudio quando o blob estiver disponível
  useEffect(() => {
    if (audioBlob && !isAnalyzing) {
      handleAnalysis()
    }
  }, [audioBlob])

  const handleAnalysis = async () => {
    if (!audioBlob) return

    setIsAnalyzing(true)
    try {
      const analysisResult = await analyzeAudio(audioBlob)
      setResult(analysisResult)
    } catch (error) {
      console.error("Erro ao analisar áudio:", error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleNewAnalysis = () => {
    setResult(null)
    resetRecording()
  }

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case "baixo": return "text-emerald-400"
      case "médio": return "text-yellow-400"
      case "alto": return "text-red-400"
      default: return "text-gray-400"
    }
  }

  const getUrgencyIcon = (level: string) => {
    switch (level) {
      case "baixo": return <CheckCircle className="w-6 h-6" />
      case "médio": return <AlertTriangle className="w-6 h-6" />
      case "alto": return <AlertCircle className="w-6 h-6" />
      default: return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Dicas de Gravação */}
      {!isRecording && !isAnalyzing && !result && (
        <RecordingTips />
      )}

      {/* Card de Gravação */}
      <Card className="bg-[#1A1A1A] border-cyan-500/30 p-8 md:p-12">
        <div className="flex flex-col items-center gap-6">
          {!isRecording && !isAnalyzing && !result && (
            <>
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Mic className="w-16 h-16 md:w-20 md:h-20 text-white" />
              </div>
              <Button
                onClick={startRecording}
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold text-xl px-12 py-6 rounded-full shadow-lg shadow-cyan-500/50 transition-all hover:scale-105"
              >
                Gravar Barulho
              </Button>
              <p className="text-gray-400 text-center text-sm">
                Clique para ativar o microfone e gravar o som do seu carro
              </p>
            </>
          )}

          {isRecording && (
            <>
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center shadow-lg shadow-red-500/50 animate-pulse">
                  <Mic className="w-16 h-16 md:w-20 md:h-20 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full animate-ping" />
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-400 mb-2">
                  {Math.floor(recordingTime / 60)}:{(recordingTime % 60).toString().padStart(2, '0')}
                </p>
                <p className="text-gray-400 text-sm">Gravando... Aproxime o celular do barulho</p>
              </div>
              <Button
                onClick={stopRecording}
                size="lg"
                className="bg-red-500 hover:bg-red-600 text-white font-bold text-xl px-12 py-6 rounded-full shadow-lg shadow-red-500/50 transition-all hover:scale-105"
              >
                <Square className="w-6 h-6 mr-2 fill-white" />
                Parar Gravação
              </Button>
            </>
          )}

          {isAnalyzing && (
            <>
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                <Loader2 className="w-16 h-16 md:w-20 md:h-20 text-white animate-spin" />
              </div>
              <p className="text-xl font-semibold text-cyan-400">
                Analisando o áudio...
              </p>
              <p className="text-gray-400 text-sm text-center">
                Comparando com nossa base de sons mecânicos
              </p>
            </>
          )}
        </div>
      </Card>

      {/* Erro de Gravação */}
      {recordingError && (
        <Alert className="bg-red-500/10 border-red-500/30">
          <AlertCircle className="h-5 w-5 text-red-400" />
          <AlertDescription className="text-red-200 text-sm">
            {recordingError}
          </AlertDescription>
        </Alert>
      )}

      {/* Resultado da Análise */}
      {result && (
        <Card className="bg-[#1A1A1A] border-cyan-500/30 p-6 md:p-8 space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-cyan-400 mb-2">
              Resultado da Análise
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-emerald-500 mx-auto rounded-full" />
          </div>

          <div className="space-y-4">
            {/* Problema Identificado */}
            <div className="bg-[#0B0B0B] rounded-lg p-4 border border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-1">Problema Identificado</p>
              <p className="text-xl font-bold text-white">{result.problem}</p>
            </div>

            {/* Peça Envolvida */}
            <div className="bg-[#0B0B0B] rounded-lg p-4 border border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-1">Peça Envolvida</p>
              <p className="text-xl font-bold text-cyan-400">{result.part}</p>
            </div>

            {/* Nível de Urgência */}
            <div className="bg-[#0B0B0B] rounded-lg p-4 border border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-2">Nível de Urgência</p>
              <div className={`flex items-center gap-3 ${getUrgencyColor(result.urgency)}`}>
                {getUrgencyIcon(result.urgency)}
                <p className="text-xl font-bold capitalize">{result.urgency}</p>
              </div>
            </div>

            {/* Orientação */}
            <div className="bg-[#0B0B0B] rounded-lg p-4 border border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-2">Orientação</p>
              <p className="text-base text-white">{result.guidance}</p>
            </div>

            {/* Confiança */}
            <div className="bg-[#0B0B0B] rounded-lg p-4 border border-cyan-500/20">
              <p className="text-sm text-gray-400 mb-2">Confiança da Análise</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all duration-500"
                    style={{ width: `${result.confidence}%` }}
                  />
                </div>
                <span className="text-lg font-bold text-cyan-400">{result.confidence}%</span>
              </div>
            </div>
          </div>

          {/* Aviso Legal */}
          <Alert className="bg-yellow-500/10 border-yellow-500/30">
            <AlertCircle className="h-5 w-5 text-yellow-400" />
            <AlertDescription className="text-yellow-200 text-sm">
              <strong>Aviso:</strong> Este resultado é apenas orientativo e não substitui a avaliação de um mecânico profissional. Recomendamos sempre consultar um especialista.
            </AlertDescription>
          </Alert>

          {/* Botão Nova Análise */}
          <Button
            onClick={handleNewAnalysis}
            className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-bold py-6 text-lg"
          >
            Nova Análise
          </Button>
        </Card>
      )}
    </div>
  )
}
