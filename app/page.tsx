import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Hero com Imagem de Fundo */}
      <div 
        className="text-white py-16 px-4 relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/fundo-header.png)' }}
      >
        {/* Overlay escuro para melhor contraste do texto */}
        
        
        <div className="max-w-6xl mx-auto text-center relative z-10">
          {/* Espaço para a Logo - SÓ COM BORDA VERMELHA */}
          <div className="mb-1 flex justify-center">
            <div className="p-1">
              <Image 
                src="/Foto Perfil.png"
                alt="COPACT Logo" 
                width={300}
                height={300}
                className="aspect-square rounded-full object-cover overflow-hidden"
                priority
              />
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mb-3">
            <div className="text-6xl">🏆</div>
            <div className="p-2 ">
              <Image 
                src="/copact-20.png"
                alt="COPACT Logo" 
                width={400}
                height={200}
                className="object-contain"
                priority
              />
            </div>
            <div className="text-6xl">🏆</div>
          </div>
          <p className="text-xl md:text-2xl mb-8 bg-black opacity-80 text-gray-200 max-w-3xl mx-auto">
            CT COMP joined the game
          </p>
          <div className="bg-[#8b0000] inline-block px-8 py-4 rounded-lg border-2 border-white">
            <span className="font-bold text-2xl">HARD MODE SELECTED</span>
          </div>
        </div>
      </div>

      {/* Resto do código permanece igual */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Cards de navegação... */}
          <Link 
            href="/equipes" 
            className="bg-white border-4 border-black rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
          >
            <div className="p-8 text-center">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">👥</div>
              <h2 className="text-2xl font-bold text-black mb-4">EQUIPES</h2>
              <p className="text-gray-700 mb-6">Cadastre e gerencie todas as equipes participantes</p>
              <div className="bg-black text-white py-3 px-6 rounded-lg font-bold text-lg border-2 border-[#8b0000]">
                GERENCIAR
              </div>
            </div>
          </Link>
          
          <Link 
            href="/chaveamento" 
            className="bg-[#2d2d2d] text-white border-4 border-[#8b0000] rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
          >
            <div className="p-8 text-center">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">📊</div>
              <h2 className="text-2xl font-bold text-white mb-4">CHAVEAMENTO</h2>
              <p className="text-gray-300 mb-6">Sistema eliminatório com geração automática</p>
              <div className="bg-[#8b0000] text-white py-3 px-6 rounded-lg font-bold text-lg border-2 border-white">
                VER CHAVES
              </div>
            </div>
          </Link>
          
          <Link 
            href="/pontuacao" 
            className="bg-white border-4 border-black rounded-xl shadow-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
          >
            <div className="p-8 text-center">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">⭐</div>
              <h2 className="text-2xl font-bold text-black mb-4">PONTUAÇÃO</h2>
              <p className="text-gray-700 mb-6">Ranking completo com estatísticas detalhadas</p>
              <div className="bg-black text-white py-3 px-6 rounded-lg font-bold text-lg border-2 border-[#8b0000]">
                VER RANKING
              </div>
            </div>
          </Link>
        </div>

        {/* Status Rápido */}
        <div className="bg-[#2d2d2d] text-white rounded-2xl p-8 mb-12 border-4 border-[#8b0000]">
          <h2 className="text-3xl font-bold text-center mb-8 text-white">STATUS DO CAMPEONATO</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-white text-black p-6 rounded-xl border-4 border-black">
              <div className="text-3xl font-bold">0</div>
              <div className="font-bold">EQUIPES</div>
            </div>
            <div className="bg-white text-[#8b0000] p-6 rounded-xl border-4 border-[#8b0000]">
              <div className="text-3xl font-bold">0</div>
              <div className="font-bold">PARTIDAS</div>
            </div>
            <div className="bg-black text-white p-6 rounded-xl border-4 border-white">
              <div className="text-3xl font-bold">0</div>
              <div className="font-bold">EM ANDAMENTO</div>
            </div>
            <div className="bg-[#8b0000] text-white p-6 rounded-xl border-4 border-black">
              <div className="text-3xl font-bold">0</div>
              <div className="font-bold">FINALIZADAS</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Link 
            href="/equipes" 
            className="bg-[#8b0000] hover:bg-[#a00000] text-white font-bold text-xl py-4 px-16 rounded-xl inline-flex items-center gap-3 transition-colors border-4 border-black shadow-2xl"
          >
            🚀 INICIAR CAMPEONATO
            <span className="text-2xl">→</span>
          </Link>
          <p className="text-gray-600 mt-4 font-semibold">
            Cadastre as primeiras equipes e inicie seu torneio
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black text-white py-12 mt-16 border-t-4 border-[#8b0000]">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-4xl font-bold mb-4">
            <span className="text-white">COPA CT</span>
          </div>Vamos ter competição de , Sopa russa, Truco, 🎯
          <p className="text-gray-300 text-lg mb-6">Depois que começa NÃO PARA</p>
          <div className="flex justify-center gap-3 mt-6 text-lg font-semibold">
            <span className="text-white">⚽ FLIP CUP</span>
            <span className="text-[#8b0000]">🥣 SOPA RUSSA</span>
            <span className="text-[#8b0000]">♣️ TRUCO</span>
            <span className="text-white">🎯 CUP CASTLE</span>
            <span className="text-[#8b0000]">🏆 FUNIL DE BREJA</span>
          </div>
          <div className="mt-8 text-gray-400">
  <p>© 2026 COPA CT - Todos os direitos <span className="text-[#8b0000]">NÃO</span> reservados</p>
</div>
        </div>
      </div>
    </div>
  )
}