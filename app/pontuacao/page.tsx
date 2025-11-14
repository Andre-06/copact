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

  // Carregar dados do localStorage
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

  // Ordenar equipes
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

  // Aplicar filtro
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
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando ranking...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4 border-b-4 border-[#8b0000]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-gray-300 hover:text-white mb-6 inline-block font-semibold text-lg">
                ← Voltar para início
              </Link>
              <h1 className="text-4xl font-bold mb-5">📊 PONTUAÇÃO E RANKING</h1>
              <p className="text-gray-300 text-lg">Classificação e estatísticas do campeonato</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#8b0000]">{equipes.length}</div>
              <div className="text-sm text-gray-300">EQUIPES</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 text-center">
            <div className="text-2xl font-bold text-[#8b0000]">{partidas.filter(p => p.finalizada).length}</div>
            <div className="text-sm text-black font-semibold">PARTIDAS</div>
          </div>
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 text-center">
            <div className="text-2xl font-bold text-[#8b0000]">
              {equipes.filter(e => e.jogos > 0).length}
            </div>
            <div className="text-sm text-black font-semibold">EQUIPES ATIVAS</div>
          </div>
        </div>

        {/* Filtros e Controles */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">🎯 CLASSIFICAÇÃO GERAL</h2>
              <p className="text-gray-600 font-semibold">
                {equipes.length} EQUIPE{equipes.length !== 1 ? 'S' : ''} PARTICIPANTE{equipes.length !== 1 ? 'S' : ''}
              </p>
            </div>
            
            <div className="flex gap-4 flex-wrap">
              <div>
                <label className="block text-sm font-medium text-black mb-1 font-bold">ORDENAR POR:</label>
                <select 
                  value={ordenacao}
                  onChange={(e) => setOrdenacao(e.target.value as 'pontos' | 'vitorias')}
                  className="border-2 border-black rounded-lg px-3 py-2 text-black font-semibold"
                >
                  <option value="pontos">PONTOS</option>
                  <option value="vitorias">VITÓRIAS</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-black mb-1 font-bold">MOSTRAR:</label>
                <select 
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value as 'todos' | 'top5' | 'top10')}
                  className="border-2 border-black rounded-lg px-3 py-2 text-black font-semibold"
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
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-2xl font-bold text-black mb-4">NENHUMA EQUIPE CADASTRADA</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto font-semibold">
              Cadastre equipes e comece o campeonato para ver as estatísticas e ranking.
            </p>
            <Link 
              href="/equipes" 
              className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] inline-block font-bold border-2 border-black"
            >
              👥 CADASTRAR EQUIPES
            </Link>
          </div>
        ) : (
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl overflow-hidden">
            {/* Cabeçalho da Tabela - Ajustado com espaçamento */}
            <div className="grid grid-cols-12 gap-4 p-4 bg-black text-white font-bold border-b-4 border-[#8b0000]">
              <div className="col-span-1 text-center">#</div>
              <div className="col-span-6">EQUIPE</div>
              <div className="col-span-1 text-center">PTS</div>
              <div className="col-span-1 text-center">J</div>
              <div className="col-span-1 text-center">V</div>
              <div className="col-span-1 text-center">D</div>
              <div className="col-span-1 text-center">E</div>
            </div>

            {/* Lista de Equipes - Ajustado com espaçamento */}
            <div className="divide-y divide-gray-300">
              {equipesFiltradas.map((equipe, index) => {
                const posicao = index + 1
                const partidasRecentes = getPartidasRecentes(equipe.nome)
                
                return (
                  <div 
                    key={equipe.id} 
                    className={`grid grid-cols-12 gap-4 p-4 items-center hover:bg-gray-50 transition-all ${
                      getCorPosicao(posicao)
                    }`}
                  >
                    {/* Posição */}
                    <div className="col-span-1 text-center">
                      <div className="flex flex-col items-center">
                        <span className="text-lg font-bold text-black">{posicao}°</span>
                        <span className="text-sm text-gray-700">{getEmojiPosicao(posicao)}</span>
                      </div>
                    </div>

                    {/* Nome da Equipe e Últimos Jogos - Mais espaço */}
                    <div className="col-span-6">
                      <div className="font-bold text-black mb-1 text-lg">{equipe.nome}</div>
                      <div className="flex gap-1">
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

                    {/* Colunas numéricas mais à direita */}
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
        )}

        {/* Líderes */}
        {equipes.length > 0 && (
          <div className="mt-8">
            <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6">
              <h3 className="text-xl font-bold text-black mb-4">🏆 LÍDERES</h3>
              <div className="space-y-3">
                {equipesOrdenadas.slice(0, 3).map((equipe, index) => (
                  <div key={equipe.id} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg border-2 border-gray-300">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{getEmojiPosicao(index + 1)}</span>
                      <span className="font-bold text-black">{equipe.nome}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-[#8b0000]">{equipe.pontos} PTS</div>
                      <div className="text-xs text-black font-semibold">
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