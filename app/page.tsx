export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">A</span>
          </div>
          <span className="font-bold text-gray-900 text-lg">AtribuiAI</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-gray-500 text-sm hover:text-gray-900">Entrar</a>
          <a href="#" className="bg-blue-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-blue-700">
            Começar grátis
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-8 py-24 text-center">
        <div className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mb-6">
          ✨ Atribuição de marketing com IA
        </div>
        <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-6">
          Descubra quais campanhas<br />realmente geram resultado
        </h1>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto">
          O AtribuiAI conecta no seu Meta Ads e Google Ads e explica em linguagem simples qual campanha gerou qual venda — sem planilha, sem SQL, sem enrolação.
        </p>
        <div className="flex items-center justify-center gap-4">
          <a href="#" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 text-lg">
            Testar grátis por 14 dias
          </a>
          <a href="#" className="text-gray-500 px-8 py-3 rounded-lg font-medium hover:text-gray-900 text-lg">
            Ver demonstração →
          </a>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
          Tudo que você precisa para entender seu ROI
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Conecta em 1 clique</h3>
            <p className="text-gray-500">Meta Ads, Google Ads e TikTok Ads conectados em segundos. Sem código, sem API complexa.</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">🤖</span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">IA explica tudo</h3>
            <p className="text-gray-500">Sem jargão técnico. A IA traduz seus dados em frases simples: "Campanha X gerou 47 vendas com custo de R$12 cada."</p>
          </div>
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Relatório automático</h3>
            <p className="text-gray-500">Receba toda semana no seu e-mail um resumo do que funcionou, o que não funcionou e o que fazer diferente.</p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-blue-600 mx-8 mb-16 rounded-3xl px-8 py-16 text-center max-w-5xl md:mx-auto">
        <h2 className="text-3xl font-bold text-white mb-4">
          Pronto para parar de adivinhar?
        </h2>
        <p className="text-blue-100 text-lg mb-8">
          Junte-se a centenas de marketers que já sabem exatamente onde investir.
        </p>
        <a href="#" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 text-lg">
          Começar grátis agora
        </a>
      </section>

      {/* Footer */}
      <footer className="text-center py-8 text-gray-400 text-sm">
        © 2026 AtribuiAI · Feito com ❤️ no Brasil
      </footer>
    </main>
  );
}