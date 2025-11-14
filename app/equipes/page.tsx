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

export default function Equipes() {
  const [equipes, setEquipes] = useState<Equipe[]>([])
  const [nomeEquipe, setNomeEquipe] = useState<string>('')
  const [editandoId, setEditandoId] = useState<number | null>(null)
  const [editandoNome, setEditandoNome] = useState<string>('')
  const [carregado, setCarregado] = useState(false)

  // Carregar equipes do localStorage quando a página carrega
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

  // Salvar equipes no localStorage sempre que mudar
  useEffect(() => {
    if (carregado) {
      localStorage.setItem('copact-equipes', JSON.stringify(equipes))
    }
  }, [equipes, carregado])

  const adicionarEquipe = (): void => {
    if (nomeEquipe.trim()) {
      const novaEquipe: Equipe = {
        id: Date.now(),
        nome: nomeEquipe,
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
    if (confirm('Tem certeza que deseja remover esta equipe?')) {
      setEquipes(equipes.filter(equipe => equipe.id !== id))
    }
  }

  const iniciarEdicao = (equipe: Equipe): void => {
    setEditandoId(equipe.id)
    setEditandoNome(equipe.nome)
  }

  const salvarEdicao = (): void => {
    if (editandoId && editandoNome.trim()) {
      setEquipes(equipes.map(equipe => 
        equipe.id === editandoId 
          ? { ...equipe, nome: editandoNome }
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
    if (confirm('Resetar todas as estatísticas desta equipe?')) {
      setEquipes(equipes.map(equipe => 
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
    }
  }

  const resetarGeral = (): void => {
    if (confirm('Tem certeza que deseja resetar TODAS as estatísticas de TODAS as equipes? Esta ação não pode ser desfeita.')) {
      setEquipes(equipes.map(equipe => ({
        ...equipe,
        pontos: 0,
        jogos: 0,
        vitorias: 0,
        derrotas: 0,
        empates: 0
      })))
    }
  }

  // Mostrar loading enquanto não carregou
  if (!carregado) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b0000] mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando equipes...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-12 px-4 border-b-4 border-[#8b0000]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/" className="text-gray-300 hover:text-white mb-6 inline-block font-semibold text-lg">
                ← Voltar para início
              </Link>
              <h1 className="text-4xl font-bold mb-5">👥 GERENCIAR EQUIPES</h1>
              <p className="text-gray-300 text-lg">Cadastre e gerencie todas as equipes do campeonato</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-[#8b0000]">{equipes.length}</div>
              <div className="text-sm text-gray-300">EQUIPES</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Formulário de Adição */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-black mb-4">➕ ADICIONAR NOVA EQUIPE</h2>
          <div className="flex gap-2 flex-col sm:flex-row">
            <input
              type="text"
              value={nomeEquipe}
              onChange={(e) => setNomeEquipe(e.target.value)}
              placeholder="Digite o nome da equipe..."
              className="flex-1 p-3 border-2 border-black rounded-lg focus:ring-2 focus:ring-[#8b0000] focus:border-transparent text-black placeholder-gray-700"
              onKeyPress={(e) => e.key === 'Enter' && adicionarEquipe()}
            />
            <button
              onClick={adicionarEquipe}
              disabled={!nomeEquipe.trim()}
              className="bg-[#8b0000] text-white px-6 py-3 rounded-lg hover:bg-[#a00000] disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black"
            >
              ADICIONAR EQUIPE
            </button>
          </div>
        </div>

        {/* Controles Gerais */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-black mb-2">🎯 CONTROLES GERAIS</h2>
              <p className="text-gray-600 font-semibold">
                Ações que afetam todas as equipes
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={resetarGeral}
                disabled={equipes.length === 0}
                className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 disabled:bg-gray-400 disabled:cursor-not-allowed font-bold border-2 border-black"
              >
                🗑️ RESETAR TODAS AS ESTATÍSTICAS
              </button>
            </div>
          </div>
        </div>

        {/* Lista de Equipes */}
        <div className="bg-white border-4 border-black rounded-xl shadow-2xl p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-black">📋 EQUIPES CADASTRADAS</h2>
            <span className="bg-black text-white px-4 py-2 rounded-full font-bold border-2 border-[#8b0000]">
              {equipes.length} EQUIPE{equipes.length !== 1 ? 'S' : ''}
            </span>
          </div>

          {equipes.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🏃‍♂️</div>
              <p className="text-gray-500 text-lg mb-2 font-semibold">NENHUMA EQUIPE CADASTRADA</p>
              <p className="text-gray-400">Adicione a primeira equipe para começar o campeonato!</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {equipes.map(equipe => (
                <div key={equipe.id} className="border-4 border-black rounded-xl p-6 hover:shadow-lg transition-all bg-white">
                  <div className="flex flex-col gap-6">
                    {/* Cabeçalho com nome e estatísticas */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Nome da Equipe */}
                      <div className="flex-1">
                        {editandoId === equipe.id ? (
                          <div className="flex gap-2 flex-col sm:flex-row">
                            <input
                              type="text"
                              value={editandoNome}
                              onChange={(e) => setEditandoNome(e.target.value)}
                              className="flex-1 p-3 border-2 border-black rounded text-black placeholder-gray-700"
                              placeholder="Digite o novo nome..."
                              onKeyPress={(e) => e.key === 'Enter' && salvarEdicao()}
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={salvarEdicao}
                                className="bg-green-500 text-white px-4 py-3 rounded hover:bg-green-600 font-bold border-2 border-black flex-1"
                              >
                                ✓ SALVAR
                              </button>
                              <button
                                onClick={cancelarEdicao}
                                className="bg-gray-500 text-white px-4 py-3 rounded hover:bg-gray-600 font-bold border-2 border-black flex-1"
                              >
                                ✗ CANCELAR
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                            <span className="font-bold text-xl text-black break-words">{equipe.nome}</span>
                            <button
                              onClick={() => iniciarEdicao(equipe)}
                              className="text-[#8b0000] hover:text-[#a00000] font-semibold border-2 border-[#8b0000] px-3 py-2 rounded w-fit"
                            >
                              ✏️ EDITAR
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Estatísticas */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 text-center">
                        <div className="bg-black text-white p-3 rounded-lg border-2 border-[#8b0000]">
                          <div className="font-bold text-xl">{equipe.pontos}</div>
                          <div className="text-xs sm:text-sm font-semibold">PONTOS</div>
                        </div>
                        <div className="bg-white text-black p-3 rounded-lg border-2 border-black">
                          <div className="font-bold text-xl">{equipe.jogos}</div>
                          <div className="text-xs sm:text-sm font-semibold">JOGOS</div>
                        </div>
                        <div className="bg-white text-green-600 p-3 rounded-lg border-2 border-green-600">
                          <div className="font-bold text-xl">{equipe.vitorias}</div>
                          <div className="text-xs sm:text-sm font-semibold">VITÓRIAS</div>
                        </div>
                        <div className="bg-white text-red-600 p-3 rounded-lg border-2 border-red-600">
                          <div className="font-bold text-xl">{equipe.derrotas}</div>
                          <div className="text-xs sm:text-sm font-semibold">DERROTAS</div>
                        </div>
                      </div>
                    </div>

                    {/* Ações - Agora em grid responsivo */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                      <button
                        onClick={() => adicionarPontos(equipe.id, 3)}
                        className="bg-green-500 text-white px-3 py-3 rounded text-sm hover:bg-green-600 font-bold border-2 border-black whitespace-nowrap"
                        title="Adicionar +3 pontos"
                      >
                        ✅ +3 PONTOS
                      </button>
                      <button
                        onClick={() => adicionarPontos(equipe.id, 2)}
                        className="bg-yellow-500 text-white px-3 py-3 rounded text-sm hover:bg-yellow-600 font-bold border-2 border-black whitespace-nowrap"
                        title="Adicionar +2 pontos"
                      >
                        ⚖️ +2 PONTOS
                      </button>
                      <button
                        onClick={() => adicionarPontos(equipe.id, 1)}
                        className="bg-blue-500 text-white px-3 py-3 rounded text-sm hover:bg-blue-600 font-bold border-2 border-black whitespace-nowrap"
                        title="Adicionar +1 ponto"
                      >
                        🔵 +1 PONTO
                      </button>
                      <button
                        onClick={() => adicionarPontos(equipe.id, 0)}
                        className="bg-red-500 text-white px-3 py-3 rounded text-sm hover:bg-red-600 font-bold border-2 border-black whitespace-nowrap"
                        title="Adicionar 0 pontos"
                      >
                        ❌ 0 PONTOS
                      </button>
                      <button
                        onClick={() => resetarEstatisticas(equipe.id)}
                        className="bg-gray-500 text-white px-3 py-3 rounded text-sm hover:bg-gray-600 font-bold border-2 border-black whitespace-nowrap"
                        title="Resetar Estatísticas"
                      >
                        🔄 RESET
                      </button>
                      <button
                        onClick={() => removerEquipe(equipe.id)}
                        className="bg-[#8b0000] text-white px-3 py-3 rounded text-sm hover:bg-[#a00000] font-bold border-2 border-black whitespace-nowrap"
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
    </div>
  )
}