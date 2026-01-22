// Constantes do aplicativo

// Configurações de gravação de áudio
export const AUDIO_CONFIG = {
  MAX_RECORDING_TIME: 30, // segundos
  MIN_RECORDING_TIME: 2,  // segundos
  SAMPLE_RATE: 44100,
  CHANNELS: 1,
  MIME_TYPE: 'audio/webm',
} as const

// Níveis de urgência
export const URGENCY_LEVELS = {
  BAIXO: 'baixo',
  MEDIO: 'médio',
  ALTO: 'alto',
} as const

// Mensagens do sistema
export const MESSAGES = {
  RECORDING_START: 'Gravação iniciada. Aproxime o celular do barulho.',
  RECORDING_STOP: 'Gravação finalizada. Analisando...',
  ANALYZING: 'Analisando o áudio gravado...',
  ERROR_MIC_ACCESS: 'Não foi possível acessar o microfone. Verifique as permissões.',
  ERROR_RECORDING: 'Erro durante a gravação. Tente novamente.',
  ERROR_ANALYSIS: 'Erro ao analisar o áudio. Tente novamente.',
  MIN_RECORDING_WARNING: `Grave por pelo menos ${AUDIO_CONFIG.MIN_RECORDING_TIME} segundos para melhor análise.`,
} as const

// Cores por nível de urgência
export const URGENCY_COLORS = {
  baixo: {
    text: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
    gradient: 'from-emerald-500 to-green-500',
  },
  médio: {
    text: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    gradient: 'from-yellow-500 to-orange-500',
  },
  alto: {
    text: 'text-red-400',
    bg: 'bg-red-500/10',
    border: 'border-red-500/30',
    gradient: 'from-red-500 to-pink-500',
  },
} as const

// Ícones de peças (emojis)
export const PART_ICONS = {
  amortecedor: '🔧',
  freio: '🛑',
  motor: '⚙️',
  correia: '🔗',
  suspensao: '🚗',
  rolamento: '⚫',
  embreagem: '🔄',
  escapamento: '💨',
} as const

// Configurações de análise
export const ANALYSIS_CONFIG = {
  MIN_CONFIDENCE: 60,        // Confiança mínima para exibir resultado
  PROCESSING_DELAY: 2000,    // Delay simulado de processamento (ms)
  MAX_RETRIES: 3,            // Tentativas máximas em caso de erro
} as const

// URLs e endpoints (para futura implementação)
export const API_ENDPOINTS = {
  ANALYZE: '/api/analyze',
  UPLOAD_AUDIO: '/api/upload',
  GET_HISTORY: '/api/history',
  GET_PARTS: '/api/parts',
} as const

// Configurações de cache
export const CACHE_CONFIG = {
  PARTS_TTL: 3600000,        // 1 hora em ms
  ANALYSIS_TTL: 86400000,    // 24 horas em ms
} as const

// Textos informativos
export const INFO_TEXTS = {
  DISCLAIMER: 'Este diagnóstico é apenas orientativo e não substitui a avaliação de um mecânico profissional.',
  PRIVACY: 'Seus áudios são processados localmente e não são armazenados em nossos servidores.',
  TIPS: [
    'Grave em um ambiente silencioso para melhor análise',
    'Aproxime o celular da fonte do barulho',
    'Grave por pelo menos 5 segundos',
    'Evite gravar com o motor em alta rotação',
  ],
} as const

// Configurações de UI
export const UI_CONFIG = {
  ANIMATION_DURATION: 300,   // ms
  TOAST_DURATION: 3000,      // ms
  DEBOUNCE_DELAY: 500,       // ms
} as const
