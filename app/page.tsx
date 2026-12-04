import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header Hero com Imagem de Fundo */}
      <div
        className="text-white py-10 sm:py-16 px-4 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/fundo-header.png)' }}
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Logo principal */}
          <div className="mb-3 flex justify-center">
            <div className="p-1">
              <Image
                src="/Foto Perfil.png"
                alt="COPACT Logo"
                width={300}
                height={300}
                className="w-40 h-40 sm:w-56 sm:h-56 md:w-[300px] md:h-[300px] aspect-square rounded-full object-cover overflow-hidden"
                priority
              />
            </div>
          </div>

          <div className="flex justify-center items-center gap-2 sm:gap-4 mb-4">
            <div className="text-3xl sm:text-5xl md:text-6xl shrink-0">🏆</div>
            <div className="p-1 sm:p-2 min-w-0">
              <Image
                src="/copact-20.png"
                alt="COPACT Logo"
                width={400}
                height={200}
                className="w-44 sm:w-72 md:w-[400px] h-auto object-contain mx-auto"
                priority
              />
            </div>
            <div className="text-3xl sm:text-5xl md:text-6xl shrink-0">🏆</div>
          </div>

          <p className="text-xs sm:text-lg md:text-2xl mb-6 sm:mb-8 bg-black/80 text-gray-200 max-w-3xl mx-auto px-3 py-2 rounded leading-relaxed">
            CT COMP joined the game
          </p>

          <div className="bg-[#8b0000] inline-block px-4 py-3 sm:px-8 sm:py-4 rounded-lg border-2 border-white max-w-full">
            <span className="font-bold text-xs sm:text-lg md:text-2xl leading-relaxed break-words">
              HARD MODE SELECTED
            </span>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-16">
          <Link
            href="/equipes"
            className="bg-white border-4 border-black rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 md:hover:scale-105 group block"
          >
            <div className="p-5 sm:p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform">👥</div>
              <h2 className="text-lg sm:text-2xl font-bold text-black mb-3 sm:mb-4 break-words">EQUIPES</h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 mb-5 sm:mb-6 leading-relaxed">
                Cadastre e gerencie todas as equipes participantes
              </p>
              <div className="bg-black text-white py-3 px-4 sm:px-6 rounded-lg font-bold text-xs sm:text-base md:text-lg border-2 border-[#8b0000]">
                GERENCIAR
              </div>
            </div>
          </Link>

          <Link
            href="/chaveamento"
            className="bg-[#2d2d2d] text-white border-4 border-[#8b0000] rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 md:hover:scale-105 group block"
          >
            <div className="p-5 sm:p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform">📊</div>
              <h2 className="text-lg sm:text-2xl font-bold text-white mb-3 sm:mb-4 break-words">CHAVEAMENTO</h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-5 sm:mb-6 leading-relaxed">
                Sistema eliminatório com geração automática
              </p>
              <div className="bg-[#8b0000] text-white py-3 px-4 sm:px-6 rounded-lg font-bold text-xs sm:text-base md:text-lg border-2 border-white">
                VER CHAVES
              </div>
            </div>
          </Link>

          <Link
            href="/pontuacao"
            className="bg-white border-4 border-black rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 md:hover:scale-105 group block"
          >
            <div className="p-5 sm:p-8 text-center">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-6 group-hover:scale-110 transition-transform">⭐</div>
              <h2 className="text-lg sm:text-2xl font-bold text-black mb-3 sm:mb-4 break-words">PONTUAÇÃO</h2>
              <p className="text-xs sm:text-sm md:text-base text-gray-700 mb-5 sm:mb-6 leading-relaxed">
                Ranking completo com estatísticas detalhadas
              </p>
              <div className="bg-black text-white py-3 px-4 sm:px-6 rounded-lg font-bold text-xs sm:text-base md:text-lg border-2 border-[#8b0000]">
                VER RANKING
              </div>
            </div>
          </Link>
        </div>

        {/* Status Rápido */}
        <div className="bg-[#2d2d2d] text-white rounded-2xl p-4 sm:p-8 mb-10 sm:mb-12 border-4 border-[#8b0000]">
          <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-center mb-6 sm:mb-8 text-white leading-snug">
            STATUS DO CAMPEONATO
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 text-center">
            <div className="bg-white text-black p-3 sm:p-6 rounded-xl border-4 border-black min-w-0">
              <div className="text-2xl sm:text-3xl font-bold mb-1">0</div>
              <div className="font-bold text-[10px] sm:text-xs md:text-sm break-words leading-tight">EQUIPES</div>
            </div>
            <div className="bg-white text-[#8b0000] p-3 sm:p-6 rounded-xl border-4 border-[#8b0000] min-w-0">
              <div className="text-2xl sm:text-3xl font-bold mb-1">0</div>
              <div className="font-bold text-[10px] sm:text-xs md:text-sm break-words leading-tight">PARTIDAS</div>
            </div>
            <div className="bg-black text-white p-3 sm:p-6 rounded-xl border-4 border-white min-w-0">
              <div className="text-2xl sm:text-3xl font-bold mb-1">0</div>
              <div className="font-bold text-[10px] sm:text-xs md:text-sm break-words leading-tight">EM ANDAMENTO</div>
            </div>
            <div className="bg-[#8b0000] text-white p-3 sm:p-6 rounded-xl border-4 border-black min-w-0">
              <div className="text-2xl sm:text-3xl font-bold mb-1">0</div>
              <div className="font-bold text-[10px] sm:text-xs md:text-sm break-words leading-tight">FINALIZADAS</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Link
            href="/equipes"
            className="bg-[#8b0000] hover:bg-[#a00000] text-white font-bold text-xs sm:text-lg md:text-xl py-3.5 px-6 sm:py-4 sm:px-12 md:px-16 rounded-xl inline-flex items-center justify-center gap-2 sm:gap-3 transition-colors border-4 border-black shadow-2xl w-full sm:w-auto max-w-full leading-relaxed"
          >
            <span>🚀 INICIAR CAMPEONATO</span>
            <span className="text-lg sm:text-2xl shrink-0">→</span>
          </Link>
          <p className="text-xs sm:text-sm md:text-base text-gray-600 mt-4 font-semibold leading-relaxed px-2">
            Cadastre as primeiras equipes e inicie seu torneio
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black text-white py-10 sm:py-12 mt-12 sm:mt-16 border-t-4 border-[#8b0000]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-2xl sm:text-4xl font-bold mb-4">
            <span className="text-white">COPA CT</span>
          </div>
          <p className="text-xs sm:text-base text-gray-300 mb-3 leading-relaxed">
            Vamos ter competição de Flip Cup, Sopa Russa, Truco, Cup Castle e Funil de Breja 🎯
          </p>
          <p className="text-gray-300 text-xs sm:text-base md:text-lg mb-6 leading-relaxed">
            Depois que começa NÃO PARA
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 mt-6 text-xs sm:text-base md:text-lg font-semibold">
            <span className="text-white">⚽ FLIP CUP</span>
            <span className="text-[#8b0000]">🥣 SOPA RUSSA</span>
            <span className="text-[#8b0000]">♣️ TRUCO</span>
            <span className="text-white">🎯 CUP CASTLE</span>
            <span className="text-[#8b0000]">🏆 FUNIL DE BREJA</span>
          </div>
          <div className="mt-8 text-gray-400 text-[10px] sm:text-xs md:text-sm leading-relaxed">
            <p>© 2026 COPA CT - Todos os direitos <span className="text-[#8b0000]">NÃO</span> reservados</p>
          </div>
        </div>
      </div>
    </div>
  )
}