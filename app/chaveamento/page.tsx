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

interface Grupo {
  id: number
  nome: string
  equipes: string[]
  classificacao: string[]
  finalizado: boolean
  pontosDistribuidos: boolean
}

interface Final {
  id: number
  timeA: string
  timeB: string
  vencedor: string | null
  finalizada: boolean
}

export default function Chaveamento() {
  const [equipes, setEquipes] = useState<Equipe[]>([])
  const [grupos, setGrupos] = useState<Grupo[]>([])
  const [final, setFinal] = useState<Final | null>(null)
  const [carregado, setCarregado] = useState(false)
  const [modalClassificacaoAberto, setModalClassificacaoAberto] = useState(false)
  const [grupoEditando, setGrupoEditando] = useState<Grupo | null>(null)
  const [classificacaoTemp, setClassificacaoTemp] = useState<string[]>([])
  const [modalLimparAberto, setModalLimparAberto] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)

  useEffect(() => {
    const carregarDados = () => {
      try {
        const equipesSalvas = localStorage.getItem('copact-equipes')
        const gruposSalvos = localStorage.getItem('copact-grupos')
        const finalSalva = localStorage.getItem('copact-final')

        if (equipesSalvas) {
          setEquipes(JSON.parse(equipesSalvas))
        }
        if (gruposSalvos) {
          setGrupos(JSON.parse(gruposSalvos))
        }
        if (finalSalva) {
          setFinal(JSON.parse(finalSalva))
        }
      } catch (error) {
        console.error('Erro ao carregar dados:', error)
      } finally {
        setCarregado(true)
      }
    }

    setTimeout(carregarDados, 0)
  }, [])

  useEffect(() => {
    if (carregado) {
      localStorage.setItem('copact-grupos', JSON.stringify(grupos))
      localStorage.setItem('copact-final', JSON.stringify(final))
    }
  }, [grupos, final, carregado])

  const gerarGrupos = () => {
    if (equipes.length < 3) {
      setAviso('É necessário pelo menos 3 equipes para gerar os grupos!')
      return
    }

    setAviso(null)
    const equipesEmbaralhadas = [...equipes].sort(() => Math.random() - 0.5)

    const meio = Math.ceil(equipesEmbaralhadas.length / 2)
    const grupoAEquipes = equipesEmbaralhadas.slice(0, meio).map(e => e.nome)
    const grupoBEquipes = equipesEmbaralhadas.slice(meio).map(e => e.nome)

    const novosGrupos: Grupo[] = [
      {
        id: 1,
        nome: 'Grupo A',
        equipes: grupoAEquipes,
        classificacao: [],
        finalizado: false,
        pontosDistribuidos: false
      },
      {
        id: 2,
        nome: 'Grupo B',
        equipes: grupoBEquipes,
        classificacao: [],
        finalizado: false,
        pontosDistribuidos: false
      }
    ]

    setGrupos(novosGrupos)
    setFinal(null)
  }

  const abrirModalClassificacao = (grupo: Grupo) => {
    setGrupoEditando(grupo)
    setClassificacaoTemp([...grupo.equipes])
    setModalClassificacaoAberto(true)
  }

  const salvarClassificacao = () => {
    if (!grupoEditando) return

    const gruposAtualizados = grupos.map(g =>
      g.id === grupoEditando.id
        ? {
            ...g,
            classificacao: classificacaoTemp,
            finalizado: true,
            pontosDistribuidos: false
          }
        : g
    )

    setGrupos(gruposAtualizados)
    distribuirPontosGrupo(grupoEditando.id, classificacaoTemp)

    if (gruposAtualizados.every(g => g.finalizado)) {
      gerarFinal(gruposAtualizados)
    }

    const gruposComPontosDistribuidos = gruposAtualizados.map(g =>
      g.id === grupoEditando.id
        ? { ...g, pontosDistribuidos: true }
        : g
    )

    setGrupos(gruposComPontosDistribuidos)
    setModalClassificacaoAberto(false)
    setGrupoEditando(null)
    setClassificacaoTemp([])
  }

  const gerarFinal = (gruposAtualizados: Grupo[]) => {
    const vencedorGrupoA = gruposAtualizados.find(g => g.id === 1)?.classificacao[0]
    const vencedorGrupoB = gruposAtualizados.find(g => g.id === 2)?.classificacao[0]

    if (vencedorGrupoA && vencedorGrupoB) {
      setFinal({
        id: Date.now(),
        timeA: vencedorGrupoA,
        timeB: vencedorGrupoB,
        vencedor: null,
        finalizada: false
      })
    }
  }

  const distribuirPontosGrupo = (grupoId: number, classificacao: string[]) => {
    const equipesAtualizadas = [...equipes]

    if (grupoId === 1 || grupoId === 2) {
      if (classificacao[0]) {
        const index1 = equipesAtualizadas.findIndex(e => e.nome === classificacao[0])
        if (index1 !== -1) {
          equipesAtualizadas[index1].pontos += 3
          equipesAtualizadas[index1].vitorias += 1
        }
      }

      if (classificacao[1]) {
        const index2 = equipesAtualizadas.findIndex(e => e.nome === classificacao[1])
        if (index2 !== -1) {
          equipesAtualizadas[index2].pontos += 2
        }
      }

      if (classificacao[2]) {
        const index3 = equipesAtualizadas.findIndex(e => e.nome === classificacao[2])
        if (index3 !== -1) {
          equipesAtualizadas[index3].pontos += 1
        }
      }

      classificacao.forEach(equipeNome => {
        const index = equipesAtualizadas.findIndex(e => e.nome === equipeNome)
        if (index !== -1) {
          equipesAtualizadas[index].jogos += 1
          if (equipeNome !== classificacao[0]) {
            equipesAtualizadas[index].derrotas += 1
          }
        }
      })
    }

    setEquipes(equipesAtualizadas)
    localStorage.setItem('copact-equipes', JSON.stringify(equipesAtualizadas))
  }

  const definirVencedorFinal = (vencedor: string) => {
    if (!final) return

    const finalAtualizada = {
      ...final,
      vencedor,
      finalizada: true
    }

    setFinal(finalAtualizada)
    distribuirPontosFinal(finalAtualizada)
  }

  const distribuirPontosFinal = (finalData: Final) => {
    if (!finalData.vencedor) return

    const equipesAtualizadas = [...equipes]
    const perdedor = finalData.vencedor === finalData.timeA ? finalData.timeB : finalData.timeA

    const indexVencedor = equipesAtualizadas.findIndex(e => e.nome === finalData.vencedor)
    if (indexVencedor !== -1) {
      equipesAtualizadas[indexVencedor].pontos += 2
      equipesAtualizadas[indexVencedor].vitorias += 1
    }

    const indexPerdedor = equipesAtualizadas.findIndex(e => e.nome === perdedor)
    if (indexPerdedor !== -1) {
      equipesAtualizadas[indexPerdedor].derrotas += 1
    }

    [finalData.timeA, finalData.timeB].forEach(time => {
      const index = equipesAtualizadas.findIndex(e => e.nome === time)
      if (index !== -1) {
        equipesAtualizadas[index].jogos += 1
      }
    })

    setEquipes(equipesAtualizadas)
    localStorage.setItem('copact-equipes', JSON.stringify(equipesAtualizadas))
  }

  const moverParaCima = (index: number) => {
    if (index === 0) return
    const novaClassificacao = [...classificacaoTemp]
    const temp = novaClassificacao[index]
    novaClassificacao[index] = novaClassificacao[index - 1]
    novaClassificacao[index - 1] = temp
    setClassificacaoTemp(novaClassificacao)
  }

  const moverParaBaixo = (index: number) => {
    if (index === classificacaoTemp.length - 1) return
    const novaClassificacao = [...classificacaoTemp]
    const temp = novaClassificacao[index]
    novaClassificacao[index] = novaClassificacao[index + 1]
    novaClassificacao[index + 1] = temp
    setClassificacaoTemp(novaClassificacao)
  }

  const confirmarLimparChaveamento = () => {
    setGrupos([])
    setFinal(null)
    setModalLimparAberto(false)
  }

  if (!carregado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Carregando chaveamento...</p>
        </div>
      </div>
    )
  }

  const todosGruposFinalizados = grupos.length > 0 && grupos.every(g => g.finalizado)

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
                🏆 CHAVEAMENTO POR GRUPOS
              </h1>
              <p className="text-gray-300 text-xs sm:text-base md:text-lg leading-relaxed">
                Competição única em cada grupo + Final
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
        {/* Controles */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
            <div className="min-w-0">
              <h2 className="text-base sm:text-2xl font-bold text-black mb-2 leading-snug break-words">
                🎯 CONTROLES DO CHAVEAMENTO
              </h2>
              <p className="text-gray-600 font-semibold text-xs sm:text-base leading-relaxed">
                {grupos.length > 0
                  ? `${grupos.length} grupos gerados`
                  : 'Nenhum chaveamento gerado'}
                {final && ' + Final'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full lg:w-auto">
              <button
                type="button"
                onClick={gerarGrupos}
                disabled={equipes.length < 3}
                className="bg-[#8b0000] text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-[#a00000] disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black text-xs sm:text-base w-full sm:w-auto min-h-[44px]"
              >
                🔄 GERAR GRUPOS
              </button>
              <button
                type="button"
                onClick={() => setModalLimparAberto(true)}
                disabled={grupos.length === 0 && !final}
                className="bg-gray-500 text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black text-xs sm:text-base w-full sm:w-auto min-h-[44px]"
              >
                🗑️ LIMPAR TUDO
              </button>
            </div>
          </div>

          {aviso && (
            <div className="mt-4 p-3 bg-yellow-100 border-2 border-yellow-500 rounded-lg text-xs sm:text-sm text-yellow-900 font-semibold">
              ⚠️ {aviso}
            </div>
          )}
        </div>

        {grupos.length === 0 ? (
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 sm:p-12 text-center">
            <div className="text-5xl sm:text-6xl mb-4">🏆</div>
            <h3 className="text-lg sm:text-2xl font-bold text-black mb-4 leading-snug">
              CHAVEAMENTO NÃO GERADO
            </h3>
            <p className="text-xs sm:text-base text-gray-600 mb-6 max-w-md mx-auto font-semibold leading-relaxed">
              {equipes.length < 3
                ? 'Você precisa ter pelo menos 3 equipes cadastradas para gerar os grupos.'
                : 'Clique em "GERAR GRUPOS" para começar o torneio.'}
            </p>
            {equipes.length < 3 && (
              <Link
                href="/equipes"
                className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] inline-block font-bold border-2 border-black text-xs sm:text-base min-h-[44px]"
              >
                👥 CADASTRAR EQUIPES
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-6 sm:space-y-8">
            {/* Grupos A e B */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {grupos.map(grupo => (
                <div
                  key={grupo.id}
                  className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 min-w-0"
                >
                  <div className="border-l-4 border-[#8b0000] pl-3 sm:pl-4 mb-5 sm:mb-6">
                    <h2 className="text-lg sm:text-2xl font-bold text-black leading-snug break-words">
                      👥 {grupo.nome.toUpperCase()}
                    </h2>
                    <p className="text-gray-600 font-semibold text-xs sm:text-base mt-1">
                      {grupo.finalizado ? 'Classificação definida' : 'Aguardando classificação'}
                    </p>
                  </div>

                  {/* Equipes do Grupo */}
                  <div className="mb-6">
                    <h3 className="text-sm sm:text-lg font-bold text-black mb-3">
                      📋 EQUIPES NO GRUPO
                    </h3>
                    <div className="space-y-2">
                      {grupo.equipes.map((equipe, index) => (
                        <div
                          key={equipe}
                          className="flex justify-between items-center gap-2 p-2.5 sm:p-3 rounded-lg border-2 border-gray-300 bg-gray-100 min-w-0"
                        >
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                            <span className="font-bold text-gray-700 text-xs sm:text-base shrink-0">
                              {index + 1}.
                            </span>
                            <span className="font-semibold text-black text-xs sm:text-base break-words min-w-0">
                              {equipe}
                            </span>
                          </div>
                          {!grupo.finalizado && (
                            <span className="text-[10px] sm:text-sm text-gray-500 shrink-0">
                              A definir
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Classificação do Grupo */}
                  {grupo.finalizado && (
                    <div className="mb-6">
                      <h3 className="text-sm sm:text-lg font-bold text-black mb-3">
                        🏆 CLASSIFICAÇÃO FINAL
                      </h3>
                      <div className="space-y-2">
                        {grupo.classificacao.map((equipe, index) => (
                          <div
                            key={equipe}
                            className={`flex justify-between items-center gap-2 p-2.5 sm:p-3 rounded-lg border-2 min-w-0 ${
                              index === 0
                                ? 'bg-green-100 border-green-500'
                                : index === 1
                                ? 'bg-yellow-100 border-yellow-500'
                                : 'bg-blue-100 border-blue-500'
                            }`}
                          >
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                              <span
                                className={`font-bold text-xs sm:text-base shrink-0 ${
                                  index === 0
                                    ? 'text-green-700'
                                    : index === 1
                                    ? 'text-yellow-700'
                                    : 'text-blue-700'
                                }`}
                              >
                                {index === 0 ? '🥇 1º' : index === 1 ? '🥈 2º' : '🥉 3º'}
                              </span>
                              <span className="font-semibold text-black text-xs sm:text-base break-words min-w-0">
                                {equipe}
                              </span>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="font-bold text-black text-[10px] sm:text-sm">
                                {index === 0 ? '3 pts' : index === 1 ? '2 pts' : '1 pt'}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!grupo.finalizado && (
                    <button
                      type="button"
                      onClick={() => abrirModalClassificacao(grupo)}
                      className="w-full bg-[#8b0000] text-white py-3 px-4 rounded-lg hover:bg-[#a00000] font-bold border-2 border-black text-xs sm:text-base md:text-lg min-h-[44px]"
                    >
                      🏆 DEFINIR CLASSIFICAÇÃO
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Final */}
            {final && (
              <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6">
                <div className="border-l-4 border-[#8b0000] pl-3 sm:pl-4 mb-5 sm:mb-6">
                  <h2 className="text-lg sm:text-2xl font-bold text-black leading-snug">
                    🏆 GRANDE FINAL
                  </h2>
                  <p className="text-gray-600 font-semibold text-xs sm:text-base mt-1">
                    {todosGruposFinalizados
                      ? 'Vencedores dos grupos se enfrentam!'
                      : 'Aguardando término dos grupos...'}
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <div
                    className={`border-2 rounded-lg p-4 sm:p-6 ${
                      final.finalizada
                        ? 'bg-green-50 border-green-500'
                        : 'bg-gray-50 border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span
                        className={`px-3 py-1 rounded text-xs sm:text-sm font-bold ${
                          final.finalizada
                            ? 'bg-green-500 text-white'
                            : 'bg-yellow-500 text-white'
                        }`}
                      >
                        {final.finalizada ? 'FINALIZADA' : 'PENDENTE'}
                      </span>
                    </div>

                    <div className="space-y-3 sm:space-y-4">
                      <div
                        className={`flex justify-between items-center gap-2 p-3 rounded-lg min-w-0 ${
                          final.finalizada && final.vencedor === final.timeA
                            ? 'bg-green-100 border-2 border-green-500'
                            : 'bg-gray-100 border-2 border-gray-300'
                        }`}
                      >
                        <span className="font-bold text-sm sm:text-lg text-black break-words min-w-0 flex-1">
                          {final.timeA}
                        </span>
                        {final.finalizada && (
                          <span
                            className={`font-bold text-lg sm:text-xl shrink-0 ${
                              final.vencedor === final.timeA ? 'text-green-700' : 'text-gray-700'
                            }`}
                          >
                            {final.vencedor === final.timeA ? '🏆' : ''}
                          </span>
                        )}
                      </div>

                      <div className="text-center text-lg sm:text-2xl font-bold text-black">VS</div>

                      <div
                        className={`flex justify-between items-center gap-2 p-3 rounded-lg min-w-0 ${
                          final.finalizada && final.vencedor === final.timeB
                            ? 'bg-green-100 border-2 border-green-500'
                            : 'bg-gray-100 border-2 border-gray-300'
                        }`}
                      >
                        <span className="font-bold text-sm sm:text-lg text-black break-words min-w-0 flex-1">
                          {final.timeB}
                        </span>
                        {final.finalizada && (
                          <span
                            className={`font-bold text-lg sm:text-xl shrink-0 ${
                              final.vencedor === final.timeB ? 'text-green-700' : 'text-gray-700'
                            }`}
                          >
                            {final.vencedor === final.timeB ? '🏆' : ''}
                          </span>
                        )}
                      </div>
                    </div>

                    {final.finalizada && final.vencedor && (
                      <div className="mt-4 p-3 bg-[#8b0000] border-2 border-black rounded-lg text-center">
                        <span className="text-white font-bold text-sm sm:text-lg break-words">
                          🏆 CAMPEÃO: {final.vencedor}
                        </span>
                      </div>
                    )}

                    {!final.finalizada && todosGruposFinalizados && (
                      <div className="mt-4 space-y-2">
                        <button
                          type="button"
                          onClick={() => definirVencedorFinal(final.timeA)}
                          className="w-full bg-green-500 text-white py-3 px-3 rounded-lg hover:bg-green-600 font-bold border-2 border-black text-xs sm:text-base min-h-[44px] break-words"
                        >
                          ✅ {final.timeA} VENCEU
                        </button>
                        <button
                          type="button"
                          onClick={() => definirVencedorFinal(final.timeB)}
                          className="w-full bg-green-500 text-white py-3 px-3 rounded-lg hover:bg-green-600 font-bold border-2 border-black text-xs sm:text-base min-h-[44px] break-words"
                        >
                          ✅ {final.timeB} VENCEU
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modal para definir classificação */}
        {modalClassificacaoAberto && grupoEditando && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-base sm:text-xl font-bold mb-4 text-black leading-snug break-words">
                🏆 DEFINIR CLASSIFICAÇÃO - {grupoEditando.nome}
              </h3>

              <div className="space-y-3 mb-6">
                <p className="text-xs sm:text-sm text-gray-600 font-semibold mb-3 leading-relaxed">
                  Use as setas para ordenar (1º, 2º, 3º lugar):
                </p>

                {classificacaoTemp.map((equipe, index) => (
                  <div
                    key={equipe}
                    className="flex items-center gap-2 sm:gap-3 p-2.5 sm:p-3 border-2 border-gray-300 rounded-lg bg-gray-100 min-w-0"
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span
                        className={`font-bold shrink-0 ${
                          index === 0
                            ? 'text-green-700'
                            : index === 1
                            ? 'text-yellow-700'
                            : 'text-blue-700'
                        }`}
                      >
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                      </span>
                      <span className="font-semibold text-black text-xs sm:text-base break-words min-w-0">
                        {equipe}
                      </span>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => moverParaCima(index)}
                        disabled={index === 0}
                        aria-label="Mover para cima"
                        className="bg-gray-600 text-white min-w-[40px] min-h-[40px] px-2.5 py-2 rounded font-bold text-sm disabled:bg-gray-300 active:scale-95"
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        onClick={() => moverParaBaixo(index)}
                        disabled={index === classificacaoTemp.length - 1}
                        aria-label="Mover para baixo"
                        className="bg-gray-600 text-white min-w-[40px] min-h-[40px] px-2.5 py-2 rounded font-bold text-sm disabled:bg-gray-300 active:scale-95"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-4 p-3 bg-yellow-100 border-2 border-yellow-500 rounded-lg">
                  <p className="text-[11px] sm:text-sm text-yellow-800 font-semibold leading-relaxed">
                    🎯 Pontuação: 1º = 3 pontos • 2º = 2 pontos • 3º = 1 ponto
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={salvarClassificacao}
                  className="flex-1 bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
                >
                  ✅ SALVAR CLASSIFICAÇÃO
                </button>
                <button
                  type="button"
                  onClick={() => setModalClassificacaoAberto(false)}
                  className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
                >
                  ❌ CANCELAR
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal de confirmação para Limpar Tudo */}
        {modalLimparAberto && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
            <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-5 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-base sm:text-xl font-bold mb-3 text-black leading-snug">
                🗑️ LIMPAR CHAVEAMENTO
              </h3>
              <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-6 leading-relaxed">
                Tem certeza que deseja limpar todo o chaveamento?
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={confirmarLimparChaveamento}
                  className="flex-1 bg-[#8b0000] text-white py-3 px-4 rounded-lg hover:bg-[#a00000] font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
                >
                  LIMPAR TUDO
                </button>
                <button
                  type="button"
                  onClick={() => setModalLimparAberto(false)}
                  className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
                >
                  CANCELAR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}