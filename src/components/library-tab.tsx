"use client"

import { useState, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Play, Pause, Volume2, Search } from "lucide-react"
import { carParts } from "@/lib/car-parts-data"
import type { CarPart } from "@/lib/types"

export function LibraryTab() {
  const [selectedPart, setSelectedPart] = useState<CarPart | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  // Ordenar peças alfabeticamente e filtrar por pesquisa
  const filteredAndSortedParts = useMemo(() => {
    // Primeiro, ordena alfabeticamente
    const sorted = [...carParts].sort((a, b) => 
      a.name.localeCompare(b.name, 'pt-BR')
    )

    // Depois, filtra pela pesquisa
    if (!searchQuery.trim()) {
      return sorted
    }

    const query = searchQuery.toLowerCase()
    return sorted.filter(part => 
      part.name.toLowerCase().includes(query) ||
      part.description.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const handlePartClick = (part: CarPart) => {
    setSelectedPart(part)
    setIsPlaying(false)
  }

  const togglePlaySound = () => {
    if (selectedPart) {
      // Simula reprodução de áudio (em produção, usar Web Audio API)
      setIsPlaying(!isPlaying)
      
      if (!isPlaying) {
        // Simula duração do áudio
        setTimeout(() => {
          setIsPlaying(false)
        }, 3000)
      }
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Título */}
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-cyan-400 mb-2">
          Biblioteca de Sons Automotivos
        </h2>
        <p className="text-gray-400">
          Clique em uma peça para ouvir o som característico do problema
        </p>
      </div>

      {/* Campo de Pesquisa */}
      <div className="relative max-w-2xl mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Pesquisar peça... (ex: alternador, freio, suspensão)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 pr-4 py-6 bg-[#1A1A1A] border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-400 focus:ring-cyan-400/20 text-base"
        />
        {searchQuery && (
          <Button
            onClick={() => setSearchQuery("")}
            variant="ghost"
            size="sm"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
          >
            Limpar
          </Button>
        )}
      </div>

      {/* Contador de resultados */}
      {searchQuery && (
        <p className="text-center text-sm text-gray-400">
          {filteredAndSortedParts.length} {filteredAndSortedParts.length === 1 ? 'peça encontrada' : 'peças encontradas'}
        </p>
      )}

      {/* Grid de Peças */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredAndSortedParts.length > 0 ? (
          filteredAndSortedParts.map((part) => (
            <Card
              key={part.id}
              onClick={() => handlePartClick(part)}
              className={`
                cursor-pointer transition-all duration-300 hover:scale-105
                ${selectedPart?.id === part.id 
                  ? 'bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border-cyan-400' 
                  : 'bg-[#1A1A1A] border-cyan-500/30 hover:border-cyan-400'
                }
                p-4 md:p-6
              `}
            >
              <div className="flex flex-col items-center gap-3 text-center">
                <div className={`
                  w-16 h-16 rounded-full flex items-center justify-center
                  ${selectedPart?.id === part.id 
                    ? 'bg-gradient-to-br from-cyan-500 to-emerald-500' 
                    : 'bg-[#0B0B0B]'
                  }
                `}>
                  <span className="text-3xl">{part.icon}</span>
                </div>
                <h3 className="font-bold text-white text-sm md:text-base">
                  {part.name}
                </h3>
              </div>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-gray-400 text-lg">
              Nenhuma peça encontrada para "{searchQuery}"
            </p>
            <Button
              onClick={() => setSearchQuery("")}
              variant="outline"
              className="mt-4 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
            >
              Limpar pesquisa
            </Button>
          </div>
        )}
      </div>

      {/* Detalhes da Peça Selecionada */}
      {selectedPart && (
        <Card className="bg-[#1A1A1A] border-cyan-500/30 p-6 md:p-8 space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <span className="text-4xl">{selectedPart.icon}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-cyan-400">
                {selectedPart.name}
              </h3>
              <p className="text-gray-400 text-sm">
                Clique no botão para ouvir o som característico
              </p>
            </div>
          </div>

          {/* Player de Áudio */}
          <div className="bg-[#0B0B0B] rounded-lg p-6 border border-cyan-500/20">
            <div className="flex items-center gap-4">
              <Button
                onClick={togglePlaySound}
                size="lg"
                className={`
                  ${isPlaying 
                    ? 'bg-red-500 hover:bg-red-600' 
                    : 'bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600'
                  }
                  text-white font-bold rounded-full w-16 h-16 p-0 shadow-lg transition-all hover:scale-105
                `}
              >
                {isPlaying ? (
                  <Pause className="w-8 h-8" />
                ) : (
                  <Play className="w-8 h-8 ml-1" />
                )}
              </Button>
              
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Volume2 className="w-5 h-5 text-cyan-400" />
                  <p className="text-sm font-semibold text-cyan-400">
                    {isPlaying ? 'Reproduzindo...' : 'Pronto para reproduzir'}
                  </p>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full transition-all duration-300 ${isPlaying ? 'animate-pulse' : ''}`}
                    style={{ width: isPlaying ? '100%' : '0%' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Descrição do Problema */}
          <div className="space-y-4">
            <div>
              <h4 className="text-lg font-bold text-white mb-2">
                Quando esse barulho ocorre?
              </h4>
              <p className="text-gray-300 leading-relaxed">
                {selectedPart.description}
              </p>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <h4 className="text-sm font-bold text-yellow-400 mb-2">
                Características do Som
              </h4>
              <p className="text-yellow-200 text-sm">
                {selectedPart.soundCharacteristics}
              </p>
            </div>

            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
              <h4 className="text-sm font-bold text-cyan-400 mb-2">
                O que fazer?
              </h4>
              <p className="text-cyan-200 text-sm">
                {selectedPart.recommendation}
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
