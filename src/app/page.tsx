"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecordTab } from "@/components/record-tab"
import { LibraryTab } from "@/components/library-tab"
import { Mic, Library, CreditCard, Check } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [activeTab, setActiveTab] = useState("record")

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white">
      {/* Header */}
      <header className="border-b border-cyan-500/20 bg-[#0B0B0B]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-center bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            🔊 Que Barulho é Esse?
          </h1>
          <p className="text-center text-sm text-gray-400 mt-1">
            Diagnóstico automotivo por som
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 md:py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-[#1A1A1A] border border-cyan-500/30 h-14 mb-6">
            <TabsTrigger 
              value="record" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white text-gray-400 font-semibold text-sm md:text-base flex items-center gap-2"
            >
              <Mic className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Identificar Barulho</span>
              <span className="sm:hidden">Identificar</span>
            </TabsTrigger>
            <TabsTrigger 
              value="library" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white text-gray-400 font-semibold text-sm md:text-base flex items-center gap-2"
            >
              <Library className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Biblioteca de Sons</span>
              <span className="sm:hidden">Biblioteca</span>
            </TabsTrigger>
            <TabsTrigger 
              value="pricing" 
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-cyan-500 data-[state=active]:to-emerald-500 data-[state=active]:text-white text-gray-400 font-semibold text-sm md:text-base flex items-center gap-2"
            >
              <CreditCard className="w-4 h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">Planos</span>
              <span className="sm:hidden">Planos</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="record" className="mt-0">
            <RecordTab />
          </TabsContent>

          <TabsContent value="library" className="mt-0">
            <LibraryTab />
          </TabsContent>

          <TabsContent value="pricing" className="mt-0">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent mb-3">
                  Escolha seu Plano
                </h2>
                <p className="text-gray-400 text-lg">
                  Diagnósticos precisos para manter seu carro em dia
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                {/* Plano Pay-per-Use */}
                <Card className="bg-[#1A1A1A] border-cyan-500/30 hover:border-cyan-500/60 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 flex items-center justify-center mb-4">
                      <Mic className="w-8 h-8 text-cyan-400" />
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-white">
                      Por Consulta
                    </CardTitle>
                    <CardDescription className="text-gray-400 text-base mt-2">
                      Pague apenas quando usar
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                          R$ 6,90
                        </span>
                      </div>
                      <p className="text-gray-400 mt-2">por consulta</p>
                      <div className="mt-4 inline-block bg-emerald-500/20 text-emerald-400 px-4 py-2 rounded-full text-sm font-semibold">
                        🎉 Primeira consulta GRÁTIS
                      </div>
                    </div>

                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Primeira análise gratuita</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Diagnóstico por IA avançada</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Relatório detalhado</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Sem compromisso</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-semibold py-6 text-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/50">
                      Começar Grátis
                    </Button>
                  </CardContent>
                </Card>

                {/* Plano Anual */}
                <Card className="bg-gradient-to-br from-[#1A1A1A] to-[#1F2937] border-2 border-emerald-500/50 hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-500/30 relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    MELHOR VALOR
                  </div>
                  <CardHeader className="text-center pb-4">
                    <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/30 flex items-center justify-center mb-4">
                      <CreditCard className="w-8 h-8 text-emerald-400" />
                    </div>
                    <CardTitle className="text-2xl md:text-3xl font-bold text-white">
                      Plano Anual
                    </CardTitle>
                    <CardDescription className="text-gray-400 text-base mt-2">
                      Acesso ilimitado por 1 ano
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="text-center">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                          R$ 19,90
                        </span>
                      </div>
                      <p className="text-gray-400 mt-2">por ano</p>
                      <div className="mt-4 inline-block bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold">
                        💎 Economia de até 70%
                      </div>
                    </div>

                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300 font-semibold">Consultas ilimitadas</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Diagnóstico por IA avançada</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Relatórios detalhados</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Histórico completo</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-300">Suporte prioritário</span>
                      </li>
                    </ul>

                    <Button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold py-6 text-lg transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/50 hover:scale-105">
                      Assinar Agora
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* FAQ ou informações adicionais */}
              <div className="mt-12 text-center">
                <p className="text-gray-400 text-sm">
                  💳 Pagamento seguro • 🔒 Cancele quando quiser • ✅ Garantia de 7 dias
                </p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-gray-500">
          <p>Diagnóstico orientativo • Não substitui avaliação profissional</p>
        </div>
      </footer>
    </div>
  )
}
