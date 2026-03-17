import { useState } from "react";


export default function SistemaItens() {
  const [itens, setItens] = useState([]);
  const [novoItem, setNovoItem] = useState("");
  const [indiceAtualizar, setIndiceAtualizar] = useState("");
  const [novoValor, setNovoValor] = useState("");
  const [mensagem, setMensagem] = useState("");




   const adicionarItem = () => {
    const valor = novoItem.trim();
    if (!valor) {
      setMensagem("Digite um item válido.");
      return;
    }
    setItens((prev) => [...prev, valor]);
    setNovoItem("");
    setMensagem("Item adicionado com sucesso.");
  };




  const atualizarItem = () => {
    if (indiceAtualizar === "" || isNaN(Number(indiceAtualizar))) {
      setMensagem("Informe um índice numérico para atualizar.");
      return;
    }
    const idx = Number(indiceAtualizar);
    if (idx < 0 || idx >= itens.length) {
      setMensagem("Número inválido: índice fora do intervalo.");
      return;
    }
    const valor = novoValor.trim();
    if (!valor) {
      setMensagem("Digite um novo valor válido.");
      return;
    }
    setItens((prev) => prev.map((item, i) => (i === idx ? valor : item)));
    setMensagem(`Item ${idx} atualizado com sucesso.`);
    setNovoValor("");
    setIndiceAtualizar("");
  };




  const removerPrimeiro = () => {
    if (itens.length === 0) {
      setMensagem("Não há itens para remover.");
      return;
    }
    setItens((prev) => prev.slice(1));
    setMensagem("Item removido do início.");
  };




  const removerUltimo = () => {
    if (itens.length === 0) {
      setMensagem("Não há itens para remover.");
      return;
    }
    setItens((prev) => prev.slice(0, -1));
    setMensagem("Item removido do final.");
  };




  const limparMensagem = () => setMensagem("");




  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto bg-white shadow rounded-lg p-6 space-y-6">
        <header>
          <h1 className="text-2xl font-bold text-center">
  Sistema de Controle de Itens
</h1>
        </header>




        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Adicionar item</h2>
          <div className="flex gap-2">
            <input
              className="flex-1 border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Digite o novo item"
              value={novoItem}
              onChange={(e) => setNovoItem(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && adicionarItem()}
            />
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={adicionarItem}
            >
              Adicionar
            </button>
          </div>
        </section>




        {/* Listar itens */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Itens cadastrados</h2>
          {itens.length === 0 ? (
            <p className="text-gray-600">Nenhum item cadastrado.</p>
          ) : (
            <ul className="divide-y rounded border">
              {itens.map((item, i) => (
                <li key={i} className="flex items-center justify-between p-3">
                  <span className="text-gray-800">
                    <strong>{i}:</strong> {item}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>


        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Atualizar item</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              type="number"
              min="0"
              className="border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Índice (ex.: 0)"
              value={indiceAtualizar}
              onChange={(e) => setIndiceAtualizar(e.target.value)}
            />
            <input
              className="border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Novo valor"
              value={novoValor}
              onChange={(e) => setNovoValor(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && atualizarItem()}
            />
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-amber-700"
              onClick={atualizarItem}
            >
              Atualizar
            </button>
          </div>
        </section>




        {/* Remover item */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">Remover item</h2>
          <div className="flex flex-wrap gap-2">
            <button
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
              onClick={removerPrimeiro}
              disabled={itens.length === 0}
            >
              Remover primeiro
            </button>
            <button
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
              onClick={removerUltimo}
              disabled={itens.length === 0}
            >
              Remover último
            </button>
          </div>
          </section>


        {mensagem && (
          <div className="flex items-start justify-between gap-4 rounded border border-blue-200 bg-blue-50 p-3">
            <span className="text-blue-900">{mensagem}</span>
            <button className="text-blue-700 hover:underline" onClick={limparMensagem}>
              OK
            </button>
          </div>
        )}
      </div>
    </div>
  );
}




