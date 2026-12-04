'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Equipe {
  id: number
  nome: string
  pontos: number
  jogos: number
  vitorias: number
  derrotas: number
  empates: number
}

interface Partida {
  id: number
  timeA: string
  timeB: string
  placarA: number | null
  placarB: number | null
  finalizada: boolean
  rodada: number
  vencedor: string | null
}

export default function Pontuacao() {
  const [equipes, setEquipes] = useState<Equipe[]>([])
  const [partidas, setPartidas] = useState<Partida[]>([])
  const [carregado, setCarregado] = useState(false)
  const [filtro, setFiltro] = useState<'todos' | 'top5' | 'top10'>('todos')
  const [ordenacao, setOrdenacao] = useState<'pontos' | 'vitorias'>('pontos')

  useEffect(() => {
    const carregarDados = () => {
      try {
        const equipesSalvas = localStorage.getItem('copact-equipes')
        const partidasSalvas = localStorage.getItem('copact-partidas')

        if (equipesSalvas) {
          setEquipes(JSON.parse(equipesSalvas))
        }
        if (partidasSalvas) {
          setPartidas(JSON.parse(partidasSalvas))
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setCarregado(true)
      }
    }

    setTimeout(carregarDados, 0)
  }, [])

  const equipesOrdenadas = [...equipes].sort((a, b) => {
    switch (ordenacao) {
      case 'pontos':
        return b.pontos - a.pontos || b.vitorias - a.vitorias
      case 'vitorias':
        return b.vitorias - a.vitorias || b.pontos - a.pontos
      default:
        return b.pontos - a.pontos
    }
  })

  const equipesFiltradas = filtro === 'todos'
    ? equipesOrdenadas
    : equipesOrdenadas.slice(0, filtro === 'top5' ? 5 : 10)

  const getCorPosicao = (posicao: number) => {
    switch (posicao) {
      case 1: return 'bg-yellow-100 border-yellow-400 border-l-4'
      case 2: return 'bg-gray-100 border-gray-400 border-l-4'
      case 3: return 'bg-orange-100 border-orange-400 border-l-4'
      default: return 'bg-white border-gray-300 border-l-4'
    }
  }

  const getEmojiPosicao = (posicao: number) => {
    switch (posicao) {
      case 1: return '🥇'
      case 2: return '🥈'
      case 3: return '🥉'
      case 4: case 5: return '⭐'
      default: return '🔹'
    }
  }

  const getPartidasRecentes = (nomeEquipe: string) => {
    return partidas
      .filter(p => (p.timeA === nomeEquipe || p.timeB === nomeEquipe) && p.finalizada)
      .sort((a, b) => b.id - a.id)
      .slice(0, 3)
  }

  const getResultadoPartida = (partida: Partida, nomeEquipe: string) => {
    if (partida.timeA === nomeEquipe) {
      if (partida.placarA! > partida.placarB!) return 'V'
      return 'D'
    } else {
      if (partida.placarB! > partida.placarA!) return 'V'
      return 'D'
    }
  }

  const getCorResultado = (resultado: string) => {
    switch (resultado) {
      case 'V': return 'bg-green-500 text-white'
      case 'D': return 'bg-red-500 text-white'
      default: return 'bg-gray-500 text-white'
    }
  }

  if (!carregado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Carregando ranking...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <div className="bg-black text-white py-8 sm:py-12 px-4 border-b-4 border-[#8b0000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <Link
                href="/"
                className="text-gray-300 hover:text-white mb-4 sm:mb-6 inline-block font-semibold text-sm sm:text-lg py-1"
              >
                ← Voltar para início
              </Link>
              <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-5 leading-snug break-words">
                📊 PONTUAÇÃO E RANKING
              </h1>
              <p className="text-gray-300 text-xs sm:text-base md:text-lg leading-relaxed">
                Classificação e estatísticas do campeonato
              </p>
            </div>
            <div className="flex sm:block items-center gap-3 bg-[#1a1a1a] sm:bg-transparent px-4 py-2 sm:p-0 rounded-lg border border-[#8b0000] sm:border-0 w-fit sm:text-right shrink-0">
              <div className="text-2xl sm:text-3xl font-bold text-[#8b0000]">{equipes.length}</div>
              <div className="text-xs sm:text-sm text-gray-300">EQUIPES</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-3 sm:p-4 text-center min-w-0">
            <div className="text-xl sm:text-2xl font-bold text-[#8b0000]">
              {partidas.filter(p => p.finalizada).length}
            </div>
            <div className="text-[10px] sm:text-sm text-black font-semibold break-words mt-1">PARTIDAS</div>
          </div>
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-3 sm:p-4 text-center min-w-0">
            <div className="text-xl sm:text-2xl font-bold text-[#8b0000]">
              {equipes.filter(e => e.jogos > 0).length}
            </div>
            <div className="text-[10px] sm:text-sm text-black font-semibold break-words mt-1">EQUIPES ATIVAS</div>
          </div>
        </div>

        {/* Filtros e Controles */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            <div className="min-w-0">
              <h2 className="text-lg sm:text-2xl font-bold text-black mb-2 leading-snug break-words">
                🎯 CLASSIFICAÇÃO GERAL
              </h2>
              <p className="text-gray-600 font-semibold text-xs sm:text-sm md:text-base">
                {equipes.length} EQUIPE{equipes.length !== 1 ? 'S' : ''} PARTICIPANTE{equipes.length !== 1 ? 'S' : ''}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full lg:w-auto">
              <div className="w-full sm:w-auto">
                <label className="block text-xs sm:text-sm text-black mb-1 font-bold">
                  ORDENAR POR:
                </label>
                <select
                  value={ordenacao}
                  onChange={(e) => setOrdenacao(e.target.value as 'pontos' | 'vitorias')}
                  className="w-full sm:w-auto border-2 border-black rounded-lg px-3 py-2.5 text-black font-semibold text-xs sm:text-sm bg-white min-h-[44px]"
                >
                  <option value="pontos">PONTOS</option>
                  <option value="vitorias">VITÓRIAS</option>
                </select>
              </div>

              <div className="w-full sm:w-auto">
                <label className="block text-xs sm:text-sm text-black mb-1 font-bold">
                  MOSTRAR:
                </label>
                <select
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value as 'todos' | 'top5' | 'top10')}
                  className="w-full sm:w-auto border-2 border-black rounded-lg px-3 py-2.5 text-black font-semibold text-xs sm:text-sm bg-white min-h-[44px]"
                >
                  <option value="todos">TODAS AS EQUIPES</option>
                  <option value="top5">TOP 5</option>
                  <option value="top10">TOP 10</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {equipes.length === 0 ? (
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 sm:p-12 text-center">
            <div className="text-5xl sm:text-6xl mb-4">📊</div>
            <h3 className="text-lg sm:text-2xl font-bold text-black mb-4 leading-snug">
              NENHUMA EQUIPE CADASTRADA
            </h3>
            <p className="text-xs sm:text-base text-gray-600 mb-6 max-w-md mx-auto font-semibold leading-relaxed">
              Cadastre equipes e comece o campeonato para ver as estatísticas e ranking.
            </p>
            <Link
              href="/equipes"
              className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] inline-block font-bold border-2 border-black text-xs sm:text-base min-h-[44px]"
            >
              👥 CADASTRAR EQUIPES
            </Link>
          </div>
        ) : (
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl overflow-hidden">
            {/* Versão Mobile: Cards com todas as colunas visíveis */}
            <div className="md:hidden divide-y-2 divide-gray-300">
              {equipesFiltradas.map((equipe, index) => {
                const posicao = index + 1
                const partidasRecentes = getPartidasRecentes(equipe.nome)

                return (
                  <div
                    key={equipe.id}
                    className={`p-4 ${getCorPosicao(posicao)}`}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex items-center gap-1 shrink-0 bg-black text-white px-2.5 py-1.5 rounded-lg">
                        <span className="text-sm font-bold">{posicao}°</span>
                        <span className="text-sm">{getEmojiPosicao(posicao)}</span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-black text-sm sm:text-base break-words leading-snug">
                          {equipe.nome}
                        </div>
                        {partidasRecentes.length > 0 && (
                          <div className="flex gap-1 mt-2 flex-wrap">
                            {partidasRecentes.map((partida, idx) => {
                              const resultado = getResultadoPartida(partida, equipe.nome)
                              return (
                                <span
                                  key={idx}
                                  className={`w-6 h-6 rounded-full text-[10px] flex items-center justify-center font-bold ${getCorResultado(resultado)}`}
                                  title={`${partida.timeA} ${partida.placarA} x ${partida.placarB} ${partida.timeB}`}
                                >
                                  {resultado}
                                </span>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5 text-center bg-gray-50 p-2 rounded-lg border-2 border-gray-200">
                      <div className="min-w-0">
                        <div className="text-[9px] text-gray-600 font-bold">PTS</div>
                        <div className="font-bold text-sm text-[#8b0000]">{equipe.pontos}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] text-gray-600 font-bold">J</div>
                        <div className="font-semibold text-sm text-black">{equipe.jogos}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] text-gray-600 font-bold">V</div>
                        <div className="font-bold text-sm text-green-600">{equipe.vitorias}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] text-gray-600 font-bold">D</div>
                        <div className="font-bold text-sm text-red-600">{equipe.derrotas}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[9px] text-gray-600 font-bold">E</div>
                        <div className="font-bold text-sm text-blue-600">{equipe.empates}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Versão Desktop: Tabela completa */}
            <div className="hidden md:block">
              <div className="grid grid-cols-12 gap-2 lg:gap-4 p-4 bg-black text-white font-bold border-b-4 border-[#8b0000] text-sm lg:text-base">
                <div className="col-span-1 text-center">#</div>
                <div className="col-span-6">EQUIPE</div>
                <div className="col-span-1 text-center">PTS</div>
                <div className="col-span-1 text-center">J</div>
                <div className="col-span-1 text-center">V</div>
                <div className="col-span-1 text-center">D</div>
                <div className="col-span-1 text-center">E</div>
              </div>

              <div className="divide-y divide-gray-300">
                {equipesFiltradas.map((equipe, index) => {
                  const posicao = index + 1
                  const partidasRecentes = getPartidasRecentes(equipe.nome)

                  return (
                    <div
                      key={equipe.id}
                      className={`grid grid-cols-12 gap-2 lg:gap-4 p-4 items-center hover:bg-gray-50 transition-all ${
                        getCorPosicao(posicao)
                      }`}
                    >
                      <div className="col-span-1 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-lg font-bold text-black">{posicao}°</span>
                          <span className="text-sm text-gray-700">{getEmojiPosicao(posicao)}</span>
                        </div>
                      </div>

                      <div className="col-span-6 min-w-0">
                        <div className="font-bold text-black mb-1 text-base lg:text-lg break-words">
                          {equipe.nome}
                        </div>
                        <div className="flex gap-1 flex-wrap">
                          {partidasRecentes.map((partida, idx) => {
                            const resultado = getResultadoPartida(partida, equipe.nome)
                            return (
                              <span
                                key={idx}
                                className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold ${getCorResultado(resultado)}`}
                                title={`${partida.timeA} ${partida.placarA} x ${partida.placarB} ${partida.timeB}`}
                              >
                                {resultado}
                              </span>
                            )
                          })}
                        </div>
                      </div>

                      <div className="col-span-1 text-center">
                        <span className="font-bold text-xl text-[#8b0000]">{equipe.pontos}</span>
                      </div>

                      <div className="col-span-1 text-center font-semibold text-black text-lg">{equipe.jogos}</div>

                      <div className="col-span-1 text-center">
                        <span className="font-bold text-green-600 text-lg">{equipe.vitorias}</span>
                      </div>

                      <div className="col-span-1 text-center">
                        <span className="font-bold text-red-600 text-lg">{equipe.derrotas}</span>
                      </div>

                      <div className="col-span-1 text-center">
                        <span className="font-bold text-blue-600 text-lg">{equipe.empates}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Líderes */}
        {equipes.length > 0 && (
          <div className="mt-6 sm:mt-8">
            <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-black mb-4">🏆 LÍDERES</h3>
              <div className="space-y-3">
                {equipesOrdenadas.slice(0, 3).map((equipe, index) => (
                  <div
                    key={equipe.id}
                    className="flex items-center justify-between gap-3 p-3 bg-gray-100 rounded-lg border-2 border-gray-300"
                  >
                    <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                      <span className="text-lg sm:text-xl shrink-0">{getEmojiPosicao(index + 1)}</span>
                      <span className="font-bold text-black text-xs sm:text-base break-words min-w-0">
                        {equipe.nome}
                      </span>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-bold text-[#8b0000] text-xs sm:text-base">{equipe.pontos} PTS</div>
                      <div className="text-[10px] sm:text-xs text-black font-semibold">
                        {equipe.vitorias}V {equipe.derrotas}D {equipe.empates}E
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}