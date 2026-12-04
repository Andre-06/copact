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

interface ConfirmacaoState {
  titulo: string
  mensagem: string
  textoConfirmar: string
  onConfirm: () => void
}

export default function Equipes() {
  const [equipes, setEquipes] = useState<Equipe[]>([])
  const [nomeEquipe, setNomeEquipe] = useState<string>('')
  const [editandoId, setEditandoId] = useState<number | null>(null)
  const [editandoNome, setEditandoNome] = useState<string>('')
  const [carregado, setCarregado] = useState(false)
  const [confirmacao, setConfirmacao] = useState<ConfirmacaoState | null>(null)

  useEffect(() => {
    const carregarEquipes = () => {
      try {
        const equipesSalvas = localStorage.getItem('copact-equipes')
        if (equipesSalvas) {
          const equipesParse = JSON.parse(equipesSalvas)
          setEquipes(equipesParse)
        }
      } catch (error) {
        console.error('Erro ao carregar equipes:', error)
      } finally {
        setCarregado(true)
      }
    }

    setTimeout(carregarEquipes, 0)
  }, [])

  useEffect(() => {
    if (carregado) {
      localStorage.setItem('copact-equipes', JSON.stringify(equipes))
    }
  }, [equipes, carregado])

  const adicionarEquipe = (): void => {
    if (nomeEquipe.trim()) {
      const novaEquipe: Equipe = {
        id: Date.now(),
        nome: nomeEquipe.trim(),
        pontos: 0,
        jogos: 0,
        vitorias: 0,
        derrotas: 0,
        empates: 0
      }
      setEquipes([...equipes, novaEquipe])
      setNomeEquipe('')
    }
  }

  const removerEquipe = (id: number): void => {
    setConfirmacao({
      titulo: '🗑️ REMOVER EQUIPE',
      mensagem: 'Tem certeza que deseja remover esta equipe?',
      textoConfirmar: 'REMOVER',
      onConfirm: () => {
        setEquipes(prev => prev.filter(equipe => equipe.id !== id))
        setConfirmacao(null)
      }
    })
  }

  const iniciarEdicao = (equipe: Equipe): void => {
    setEditandoId(equipe.id)
    setEditandoNome(equipe.nome)
  }

  const salvarEdicao = (): void => {
    if (editandoId && editandoNome.trim()) {
      setEquipes(equipes.map(equipe =>
        equipe.id === editandoId
          ? { ...equipe, nome: editandoNome.trim() }
          : equipe
      ))
      setEditandoId(null)
      setEditandoNome('')
    }
  }

  const cancelarEdicao = (): void => {
    setEditandoId(null)
    setEditandoNome('')
  }

  const adicionarPontos = (id: number, pontos: number): void => {
    setEquipes(equipes.map(equipe =>
      equipe.id === id
        ? {
            ...equipe,
            pontos: equipe.pontos + pontos,
            jogos: equipe.jogos + 1,
            vitorias: pontos === 3 ? equipe.vitorias + 1 : equipe.vitorias,
            empates: pontos === 1 ? equipe.empates + 1 : equipe.empates,
            derrotas: pontos === 0 ? equipe.derrotas + 1 : equipe.derrotas
          }
        : equipe
    ))
  }

  const resetarEstatisticas = (id: number): void => {
    setConfirmacao({
      titulo: '🔄 RESETAR ESTATÍSTICAS',
      mensagem: 'Resetar todas as estatísticas desta equipe?',
      textoConfirmar: 'RESETAR',
      onConfirm: () => {
        setEquipes(prev => prev.map(equipe =>
          equipe.id === id
            ? {
                ...equipe,
                pontos: 0,
                jogos: 0,
                vitorias: 0,
                derrotas: 0,
                empates: 0
              }
            : equipe
        ))
        setConfirmacao(null)
      }
    })
  }

  const resetarGeral = (): void => {
    setConfirmacao({
      titulo: '🗑️ RESETAR TUDO',
      mensagem: 'Tem certeza que deseja resetar TODAS as estatísticas de TODAS as equipes? Esta ação não pode ser desfeita.',
      textoConfirmar: 'RESETAR TUDO',
      onConfirm: () => {
        setEquipes(prev => prev.map(equipe => ({
          ...equipe,
          pontos: 0,
          jogos: 0,
          vitorias: 0,
          derrotas: 0,
          empates: 0
        })))
        setConfirmacao(null)
      }
    })
  }

  if (!carregado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600 text-sm sm:text-base">Carregando equipes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <div className="bg-black text-white py-8 sm:py-12 px-4 border-b-4 border-[#8b0000]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <Link
                href="/"
                className="text-gray-300 hover:text-white mb-4 sm:mb-6 inline-block font-semibold text-sm sm:text-lg py-1"
              >
                ← Voltar para início
              </Link>
              <h1 className="text-xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-5 leading-snug break-words">
                👥 GERENCIAR EQUIPES
              </h1>
              <p className="text-gray-300 text-xs sm:text-base md:text-lg leading-relaxed">
                Cadastre e gerencie todas as equipes do campeonato
              </p>
            </div>
            <div className="flex sm:block items-center gap-3 bg-[#1a1a1a] sm:bg-transparent px-4 py-2 sm:p-0 rounded-lg border border-[#8b0000] sm:border-0 w-fit sm:text-right shrink-0">
              <div className="text-2xl sm:text-3xl font-bold text-[#8b0000]">{equipes.length}</div>
              <div className="text-xs sm:text-sm text-gray-300">EQUIPES</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {/* Formulário de Adição */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <h2 className="text-base sm:text-2xl font-bold text-black mb-4 leading-snug">
            ➕ ADICIONAR NOVA EQUIPE
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              adicionarEquipe()
            }}
            className="flex gap-3 flex-col sm:flex-row"
          >
            <input
              type="text"
              value={nomeEquipe}
              onChange={(e) => setNomeEquipe(e.target.value)}
              placeholder="Digite o nome da equipe..."
              className="flex-1 min-w-0 w-full p-3 border-2 border-black rounded-lg focus:ring-2 focus:ring-[#8b0000] focus:border-transparent text-black placeholder-gray-700 text-xs sm:text-base min-h-[44px]"
            />
            <button
              type="submit"
              disabled={!nomeEquipe.trim()}
              className="bg-[#8b0000] text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-[#a00000] disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black text-xs sm:text-base w-full sm:w-auto min-h-[44px] shrink-0"
            >
              ADICIONAR EQUIPE
            </button>
          </form>
        </div>

        {/* Controles Gerais */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6 mb-6 sm:mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="min-w-0">
              <h2 className="text-base sm:text-2xl font-bold text-black mb-2 leading-snug">
                🎯 CONTROLES GERAIS
              </h2>
              <p className="text-gray-600 font-semibold text-xs sm:text-base leading-relaxed">
                Ações que afetam todas as equipes
              </p>
            </div>
            <div className="flex gap-2 flex-wrap w-full sm:w-auto">
              <button
                type="button"
                onClick={resetarGeral}
                disabled={equipes.length === 0}
                className="bg-red-500 text-white px-4 sm:px-6 py-3 rounded-lg hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black text-xs sm:text-sm md:text-base w-full sm:w-auto min-h-[44px] leading-snug"
              >
                🗑️ RESETAR TODAS AS ESTATÍSTICAS
              </button>
            </div>
          </div>
        </div>

        {/* Lista de Equipes */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
            <h2 className="text-base sm:text-2xl font-bold text-black leading-snug">
              📋 EQUIPES CADASTRADAS
            </h2>
            <span className="bg-black text-white px-4 py-2 rounded-full font-bold border-2 border-[#8b0000] text-xs sm:text-sm w-fit shrink-0">
              {equipes.length} EQUIPE{equipes.length !== 1 ? 'S' : ''}
            </span>
          </div>

          {equipes.length === 0 ? (
            <div className="text-center py-8 sm:py-12 px-2">
              <div className="text-5xl sm:text-6xl mb-4">🏃‍♂️</div>
              <p className="text-gray-500 text-sm sm:text-lg mb-2 font-semibold leading-snug">
                NENHUMA EQUIPE CADASTRADA
              </p>
              <p className="text-gray-400 text-xs sm:text-base leading-relaxed">
                Adicione a primeira equipe para começar o campeonato!
              </p>
            </div>
          ) : (
            <div className="grid gap-4">
              {equipes.map(equipe => (
                <div
                  key={equipe.id}
                  className="border-4 border-black rounded-xl p-4 sm:p-6 hover:shadow-lg transition-all bg-white min-w-0"
                >
                  <div className="flex flex-col gap-5 sm:gap-6">
                    {/* Cabeçalho com nome e estatísticas */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Nome da Equipe */}
                      <div className="flex-1 min-w-0">
                        {editandoId === equipe.id ? (
                          <div className="flex gap-2 flex-col sm:flex-row">
                            <input
                              type="text"
                              value={editandoNome}
                              onChange={(e) => setEditandoNome(e.target.value)}
                              className="flex-1 min-w-0 w-full p-3 border-2 border-black rounded text-black placeholder-gray-700 text-xs sm:text-base min-h-[44px]"
                              placeholder="Digite o novo nome..."
                              onKeyDown={(e) => e.key === 'Enter' && salvarEdicao()}
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={salvarEdicao}
                                className="bg-green-500 text-white px-3 sm:px-4 py-3 rounded hover:bg-green-600 font-bold border-2 border-black flex-1 text-xs sm:text-sm min-h-[44px]"
                              >
                                ✓ SALVAR
                              </button>
                              <button
                                type="button"
                                onClick={cancelarEdicao}
                                className="bg-gray-500 text-white px-3 sm:px-4 py-3 rounded hover:bg-gray-600 font-bold border-2 border-black flex-1 text-xs sm:text-sm min-h-[44px]"
                              >
                                ✗ CANCELAR
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
                            <span className="font-bold text-base sm:text-xl text-black break-words min-w-0 leading-snug">
                              {equipe.nome}
                            </span>
                            <button
                              type="button"
                              onClick={() => iniciarEdicao(equipe)}
                              className="text-[#8b0000] hover:text-[#a00000] font-semibold border-2 border-[#8b0000] px-3 py-2 rounded w-fit text-xs sm:text-sm min-h-[40px] shrink-0"
                            >
                              ✏️ EDITAR
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Estatísticas */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-center">
                        <div className="bg-black text-white p-2.5 sm:p-3 rounded-lg border-2 border-[#8b0000] min-w-0">
                          <div className="font-bold text-lg sm:text-xl">{equipe.pontos}</div>
                          <div className="text-[10px] sm:text-xs font-semibold break-words mt-1">PONTOS</div>
                        </div>
                        <div className="bg-white text-black p-2.5 sm:p-3 rounded-lg border-2 border-black min-w-0">
                          <div className="font-bold text-lg sm:text-xl">{equipe.jogos}</div>
                          <div className="text-[10px] sm:text-xs font-semibold break-words mt-1">JOGOS</div>
                        </div>
                        <div className="bg-white text-green-600 p-2.5 sm:p-3 rounded-lg border-2 border-green-600 min-w-0">
                          <div className="font-bold text-lg sm:text-xl">{equipe.vitorias}</div>
                          <div className="text-[10px] sm:text-xs font-semibold break-words mt-1">VITÓRIAS</div>
                        </div>
                        <div className="bg-white text-red-600 p-2.5 sm:p-3 rounded-lg border-2 border-red-600 min-w-0">
                          <div className="font-bold text-lg sm:text-xl">{equipe.derrotas}</div>
                          <div className="text-[10px] sm:text-xs font-semibold break-words mt-1">DERROTAS</div>
                        </div>
                      </div>
                    </div>

                    {/* Ações */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                      <button
                        type="button"
                        onClick={() => adicionarPontos(equipe.id, 3)}
                        className="bg-green-500 text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-green-600 font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Adicionar +3 pontos"
                      >
                        ✅ +3 PONTOS
                      </button>
                      <button
                        type="button"
                        onClick={() => adicionarPontos(equipe.id, 2)}
                        className="bg-yellow-500 text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-yellow-600 font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Adicionar +2 pontos"
                      >
                        ⚖️ +2 PONTOS
                      </button>
                      <button
                        type="button"
                        onClick={() => adicionarPontos(equipe.id, 1)}
                        className="bg-blue-500 text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-blue-600 font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Adicionar +1 ponto"
                      >
                        🔵 +1 PONTO
                      </button>
                      <button
                        type="button"
                        onClick={() => adicionarPontos(equipe.id, 0)}
                        className="bg-red-500 text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-red-600 font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Adicionar 0 pontos"
                      >
                        ❌ 0 PONTOS
                      </button>
                      <button
                        type="button"
                        onClick={() => resetarEstatisticas(equipe.id)}
                        className="bg-gray-500 text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-gray-600 font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Resetar Estatísticas"
                      >
                        🔄 RESET
                      </button>
                      <button
                        type="button"
                        onClick={() => removerEquipe(equipe.id)}
                        className="bg-[#8b0000] text-white px-2 py-3 rounded text-[10px] sm:text-xs hover:bg-[#a00000] font-bold border-2 border-black min-h-[44px] flex items-center justify-center text-center leading-tight"
                        title="Remover Equipe"
                      >
                        🗑️ REMOVER
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Confirmação Mobile-Friendly */}
      {confirmacao && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-5 sm:p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <h3 className="text-base sm:text-xl font-bold mb-3 text-black leading-snug">
              {confirmacao.titulo}
            </h3>
            <p className="text-xs sm:text-sm text-gray-700 font-semibold mb-6 leading-relaxed">
              {confirmacao.mensagem}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                onClick={confirmacao.onConfirm}
                className="flex-1 bg-[#8b0000] text-white py-3 px-4 rounded-lg hover:bg-[#a00000] font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
              >
                {confirmacao.textoConfirmar}
              </button>
              <button
                type="button"
                onClick={() => setConfirmacao(null)}
                className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 font-bold border-2 border-black text-xs sm:text-sm min-h-[44px]"
              >
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}