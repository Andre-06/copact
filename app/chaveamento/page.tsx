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
  classificacao: string[] // [1º, 2º, 3º]
  finalizado: boolean
  pontosDistribuidos: boolean // Nova propriedade para controlar se os pontos já foram distribuídos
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

  // Carregar dados do localStorage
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

  // Salvar dados no localStorage
  useEffect(() => {
    if (carregado) {
      localStorage.setItem('copact-grupos', JSON.stringify(grupos))
      localStorage.setItem('copact-final', JSON.stringify(final))
    }
  }, [grupos, final, carregado])

  // Gerar grupos
  const gerarGrupos = () => {
    if (equipes.length < 3) {
      alert('É necessário pelo menos 3 equipes para gerar os grupos!')
      return
    }

    // Embaralhar equipes
    const equipesEmbaralhadas = [...equipes].sort(() => Math.random() - 0.5)
    
    // Dividir em 2 grupos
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
    // Iniciar com a ordem atual das equipes do grupo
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
            pontosDistribuidos: false // Marcar que precisa distribuir pontos
          }
        : g
    )

    setGrupos(gruposAtualizados)

    // Distribuir pontos APENAS para o grupo que está sendo salvo
    distribuirPontosGrupo(grupoEditando.id, classificacaoTemp)

    // Verificar se ambos grupos estão finalizados para gerar a final
    if (gruposAtualizados.every(g => g.finalizado)) {
      gerarFinal(gruposAtualizados)
    }

    // Marcar que os pontos foram distribuídos para este grupo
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

  // Nova função para distribuir pontos apenas para um grupo específico
  const distribuirPontosGrupo = (grupoId: number, classificacao: string[]) => {
    const equipesAtualizadas = [...equipes]

    // Apenas distribuir pontos para o grupo específico
    if (grupoId === 1 || grupoId === 2) {
      // 1º lugar: 3 pontos
      if (classificacao[0]) {
        const index1 = equipesAtualizadas.findIndex(e => e.nome === classificacao[0])
        if (index1 !== -1) {
          equipesAtualizadas[index1].pontos += 3
          equipesAtualizadas[index1].vitorias += 1
        }
      }

      // 2º lugar: 2 pontos
      if (classificacao[1]) {
        const index2 = equipesAtualizadas.findIndex(e => e.nome === classificacao[1])
        if (index2 !== -1) {
          equipesAtualizadas[index2].pontos += 2
        }
      }

      // 3º lugar: 1 ponto
      if (classificacao[2]) {
        const index3 = equipesAtualizadas.findIndex(e => e.nome === classificacao[2])
        if (index3 !== -1) {
          equipesAtualizadas[index3].pontos += 1
        }
      }

      // Todos jogam 1 "jogo" (a competição do grupo)
      classificacao.forEach(equipeNome => {
        const index = equipesAtualizadas.findIndex(e => e.nome === equipeNome)
        if (index !== -1) {
          equipesAtualizadas[index].jogos += 1
          // Se não é 1º, conta como derrota (apenas para estatísticas)
          if (equipeNome !== classificacao[0]) {
            equipesAtualizadas[index].derrotas += 1
          }
        }
      })
    }

    setEquipes(equipesAtualizadas)
    localStorage.setItem('copact-equipes', JSON.stringify(equipesAtualizadas))
  }

  // Remover a função antiga que distribuía pontos para todos os grupos
  const distribuirPontosGrupos = (gruposAtualizados: Grupo[]) => {
    // Esta função não é mais usada
  }

  const definirVencedorFinal = (vencedor: string) => {
    if (!final) return

    const finalAtualizada = {
      ...final,
      vencedor,
      finalizada: true
    }

    setFinal(finalAtualizada)

    // Distribuir pontos da final
    distribuirPontosFinal(finalAtualizada)
  }

  const distribuirPontosFinal = (final: Final) => {
    if (!final.vencedor) return

    const equipesAtualizadas = [...equipes]
    const perdedor = final.vencedor === final.timeA ? final.timeB : final.timeA

    // Vencedor: 2 pontos
    const indexVencedor = equipesAtualizadas.findIndex(e => e.nome === final.vencedor)
    if (indexVencedor !== -1) {
      equipesAtualizadas[indexVencedor].pontos += 2
      equipesAtualizadas[indexVencedor].vitorias += 1
    }

    // Perdedor: 0 pontos, mas conta derrota
    const indexPerdedor = equipesAtualizadas.findIndex(e => e.nome === perdedor)
    if (indexPerdedor !== -1) {
      equipesAtualizadas[indexPerdedor].derrotas += 1
    }

    // Ambos jogam 1 jogo na final
    [final.timeA, final.timeB].forEach(time => {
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

  const limparChaveamento = () => {
    if (confirm('Tem certeza que deseja limpar todo o chaveamento?')) {
      setGrupos([])
      setFinal(null)
    }
  }

  if (!carregado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando chaveamento...</p>
        </div>
      </div>
    )
  }

  const todosGruposFinalizados = grupos.length > 0 && grupos.every(g => g.finalizado)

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
              <h1 className="text-4xl font-bold mb-5">🏆 CHAVEAMENTO POR GRUPOS</h1>
              <p className="text-gray-300 text-lg">Competição única em cada grupo + Final</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#8b0000]">{equipes.length}</div>
              <div className="text-sm text-gray-300">EQUIPES</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Controles */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">🎯 CONTROLES DO CHAVEAMENTO</h2>
              <p className="text-gray-600 font-semibold">
                {grupos.length > 0 
                  ? `${grupos.length} grupos gerados` 
                  : 'Nenhum chaveamento gerado'
                }
                {final && ' + Final'}
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={gerarGrupos}
                disabled={equipes.length < 3}
                className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black"
              >
                🔄 GERAR GRUPOS
              </button>
              <button
                onClick={limparChaveamento}
                disabled={grupos.length === 0 && !final}
                className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black"
              >
                🗑️ LIMPAR TUDO
              </button>
            </div>
          </div>
        </div>

        {grupos.length === 0 ? (
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-12 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold text-black mb-4">CHAVEAMENTO NÃO GERADO</h3>
            <p className="text-gray-600 mb-6 max-w-md mx-auto font-semibold">
              {equipes.length < 3 
                ? 'Você precisa ter pelo menos 3 equipes cadastradas para gerar os grupos.'
                : 'Clique em "GERAR GRUPOS" para começar o torneio.'
              }
            </p>
            {equipes.length < 3 && (
              <Link 
                href="/equipes" 
                className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] inline-block font-bold border-2 border-black"
              >
                👥 CADASTRAR EQUIPES
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Grupos A e B */}
            <div className="grid md:grid-cols-2 gap-8">
              {grupos.map(grupo => (
                <div key={grupo.id} className="bg-white border-4 border-black rounded-xl shadow-2xl p-6">
                  <div className="border-l-4 border-[#8b0000] pl-4 mb-6">
                    <h2 className="text-2xl font-bold text-black">
                      👥 {grupo.nome.toUpperCase()}
                    </h2>
                    <p className="text-gray-600 font-semibold">
                      {grupo.finalizado ? 'Classificação definida' : 'Aguardando classificação'}
                    </p>
                  </div>

                  {/* Equipes do Grupo */}
                  <div className="mb-6">
                    <h3 className="text-lg font-bold text-black mb-3">📋 EQUIPES NO GRUPO</h3>
                    <div className="space-y-2">
                      {grupo.equipes.map((equipe, index) => (
                        <div 
                          key={equipe}
                          className="flex justify-between items-center p-3 rounded-lg border-2 border-gray-300 bg-gray-100"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-gray-700">
                              {index + 1}.
                            </span>
                            <span className="font-semibold text-black">{equipe}</span>
                          </div>
                          {!grupo.finalizado && (
                            <span className="text-sm text-gray-500">A definir</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Classificação do Grupo */}
                  {grupo.finalizado && (
                    <div className="mb-6">
                      <h3 className="text-lg font-bold text-black mb-3">🏆 CLASSIFICAÇÃO FINAL</h3>
                      <div className="space-y-2">
                        {grupo.classificacao.map((equipe, index) => (
                          <div 
                            key={equipe}
                            className={`flex justify-between items-center p-3 rounded-lg border-2 ${
                              index === 0 ? 'bg-green-100 border-green-500' : 
                              index === 1 ? 'bg-yellow-100 border-yellow-500' : 
                              'bg-blue-100 border-blue-500'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`font-bold ${
                                index === 0 ? 'text-green-700' : 
                                index === 1 ? 'text-yellow-700' : 
                                'text-blue-700'
                              }`}>
                                {index === 0 ? '🥇 1º' : index === 1 ? '🥈 2º' : '🥉 3º'}
                              </span>
                              <span className="font-semibold text-black">{equipe}</span>
                            </div>
                            <div className="text-right">
                              <div className="font-bold text-black">
                                {index === 0 ? '3 pontos' : index === 1 ? '2 pontos' : '1 ponto'}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!grupo.finalizado && (
                    <button
                      onClick={() => abrirModalClassificacao(grupo)}
                      className="w-full bg-[#8b0000] text-white py-3 rounded-lg hover:bg-[#a00000] font-bold border-2 border-black text-lg"
                    >
                      🏆 DEFINIR CLASSIFICAÇÃO
                    </button>
                  )}
                </div>
              ))}
            </div>

            {/* Final */}
            {final && (
              <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6">
                <div className="border-l-4 border-[#8b0000] pl-4 mb-6">
                  <h2 className="text-2xl font-bold text-black">🏆 GRANDE FINAL</h2>
                  <p className="text-gray-600 font-semibold">
                    {todosGruposFinalizados ? 'Vencedores dos grupos se enfrentam!' : 'Aguardando término dos grupos...'}
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  <div className={`border-2 rounded-lg p-6 ${
                    final.finalizada 
                      ? 'bg-green-50 border-green-500' 
                      : 'bg-gray-50 border-gray-300'
                  }`}>
                    <div className="flex justify-between items-start mb-4">
                      <span className={`px-3 py-1 rounded text-sm font-bold ${
                        final.finalizada 
                          ? 'bg-green-500 text-white' 
                          : 'bg-yellow-500 text-white'
                      }`}>
                        {final.finalizada ? 'FINALIZADA' : 'PENDENTE'}
                      </span>
                    </div>

                    <div className="space-y-4">
                      <div className={`flex justify-between items-center p-3 rounded-lg ${
                        final.finalizada && final.vencedor === final.timeA
                          ? 'bg-green-100 border-2 border-green-500' 
                          : 'bg-gray-100 border-2 border-gray-300'
                      }`}>
                        <span className="font-bold text-lg text-black">{final.timeA}</span>
                        {final.finalizada && (
                          <span className={`font-bold text-xl ${
                            final.vencedor === final.timeA ? 'text-green-700' : 'text-gray-700'
                          }`}>
                            {final.vencedor === final.timeA ? '🏆' : ''}
                          </span>
                        )}
                      </div>

                      <div className="text-center text-2xl font-bold text-black">VS</div>

                      <div className={`flex justify-between items-center p-3 rounded-lg ${
                        final.finalizada && final.vencedor === final.timeB
                          ? 'bg-green-100 border-2 border-green-500' 
                          : 'bg-gray-100 border-2 border-gray-300'
                      }`}>
                        <span className="font-bold text-lg text-black">{final.timeB}</span>
                        {final.finalizada && (
                          <span className={`font-bold text-xl ${
                            final.vencedor === final.timeB ? 'text-green-700' : 'text-gray-700'
                          }`}>
                            {final.vencedor === final.timeB ? '🏆' : ''}
                          </span>
                        )}
                      </div>
                    </div>

                    {final.finalizada && final.vencedor && (
                      <div className="mt-4 p-3 bg-[#8b0000] border-2 border-black rounded-lg text-center">
                        <span className="text-white font-bold text-lg">
                          🏆 CAMPEÃO: {final.vencedor}
                        </span>
                      </div>
                    )}

                    {!final.finalizada && todosGruposFinalizados && (
                      <div className="mt-4 space-y-2">
                        <button
                          onClick={() => definirVencedorFinal(final.timeA)}
                          className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-bold border-2 border-black"
                        >
                          ✅ {final.timeA} VENCEU
                        </button>
                        <button
                          onClick={() => definirVencedorFinal(final.timeB)}
                          className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-bold border-2 border-black"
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
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4 text-black">
                🏆 DEFINIR CLASSIFICAÇÃO - {grupoEditando.nome}
              </h3>
              
              <div className="space-y-3 mb-6">
                <p className="text-sm text-gray-600 font-semibold mb-3">
                  Arraste para ordenar (1º, 2º, 3º lugar):
                </p>
                
                {classificacaoTemp.map((equipe, index) => (
                  <div 
                    key={equipe}
                    className="flex items-center gap-3 p-3 border-2 border-gray-300 rounded-lg bg-gray-100"
                  >
                    <div className="flex items-center gap-2 flex-1">
                      <span className={`font-bold ${
                        index === 0 ? 'text-green-700' : 
                        index === 1 ? 'text-yellow-700' : 
                        'text-blue-700'
                      }`}>
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                      </span>
                      <span className="font-semibold text-black">{equipe}</span>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => moverParaCima(index)}
                        disabled={index === 0}
                        className="bg-gray-500 text-white p-1 rounded disabled:bg-gray-300"
                      >
                        ↑
                      </button>
                      <button
                        onClick={() => moverParaBaixo(index)}
                        disabled={index === classificacaoTemp.length - 1}
                        className="bg-gray-500 text-white p-1 rounded disabled:bg-gray-300"
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                ))}

                <div className="mt-4 p-3 bg-yellow-100 border-2 border-yellow-500 rounded-lg">
                  <p className="text-sm text-yellow-800 font-semibold">
                    🎯 Pontuação: 1º = 3 pontos • 2º = 2 pontos • 3º = 1 ponto
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={salvarClassificacao}
                  className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 font-bold border-2 border-black"
                >
                  ✅ SALVAR CLASSIFICAÇÃO
                </button>
                <button
                  onClick={() => setModalClassificacaoAberto(false)}
                  className="flex-1 bg-gray-500 text-white py-3 rounded-lg hover:bg-gray-600 font-bold border-2 border-black"
                >
                  ❌ CANCELAR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}