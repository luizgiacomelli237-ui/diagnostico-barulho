import { useState, useRef, useCallback } from 'react'
import { AUDIO_CONFIG, MESSAGES } from '@/lib/constants'

interface UseAudioRecorderReturn {
  isRecording: boolean
  recordingTime: number
  audioBlob: Blob | null
  error: string | null
  startRecording: () => Promise<void>
  stopRecording: () => void
  resetRecording: () => void
}

/**
 * Hook customizado para gerenciar gravação de áudio
 * Encapsula toda a lógica de MediaRecorder e Web Audio API
 */
export function useAudioRecorder(): UseAudioRecorderReturn {
  const [isRecording, setIsRecording] = useState(false)
  const [recordingTime, setRecordingTime] = useState(0)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [error, setError] = useState<string | null>(null)

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const streamRef = useRef<MediaStream | null>(null)

  /**
   * Inicia a gravação de áudio
   */
  const startRecording = useCallback(async () => {
    try {
      setError(null)
      setAudioBlob(null)

      // Solicita acesso ao microfone
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          sampleRate: AUDIO_CONFIG.SAMPLE_RATE,
        } 
      })

      streamRef.current = stream

      // Configura MediaRecorder
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: AUDIO_CONFIG.MIME_TYPE,
      })

      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      // Handler para dados disponíveis
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      // Handler para fim da gravação
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: AUDIO_CONFIG.MIME_TYPE })
        setAudioBlob(blob)
        
        // Limpa o stream
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop())
          streamRef.current = null
        }
      }

      // Inicia gravação
      mediaRecorder.start()
      setIsRecording(true)
      setRecordingTime(0)

      // Timer de gravação
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          const newTime = prev + 1
          
          // Para automaticamente ao atingir tempo máximo
          if (newTime >= AUDIO_CONFIG.MAX_RECORDING_TIME) {
            stopRecording()
          }
          
          return newTime
        })
      }, 1000)

    } catch (err) {
      console.error('Erro ao iniciar gravação:', err)
      setError(MESSAGES.ERROR_MIC_ACCESS)
      setIsRecording(false)
    }
  }, [])

  /**
   * Para a gravação de áudio
   */
  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)

      // Limpa o timer
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }

      // Verifica tempo mínimo
      if (recordingTime < AUDIO_CONFIG.MIN_RECORDING_TIME) {
        setError(MESSAGES.MIN_RECORDING_WARNING)
      }
    }
  }, [isRecording, recordingTime])

  /**
   * Reseta o estado da gravação
   */
  const resetRecording = useCallback(() => {
    setAudioBlob(null)
    setRecordingTime(0)
    setError(null)
    setIsRecording(false)

    // Limpa recursos
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }

    if (mediaRecorderRef.current) {
      mediaRecorderRef.current = null
    }

    chunksRef.current = []
  }, [])

  return {
    isRecording,
    recordingTime,
    audioBlob,
    error,
    startRecording,
    stopRecording,
    resetRecording,
  }
}
