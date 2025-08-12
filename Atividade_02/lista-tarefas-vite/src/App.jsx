import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState([]);
  const [editandoIndex, setEditandoIndex] = useState(null);
  const [novoTexto, setNovoTexto] = useState('');
  const [filtro, setFiltro] = useState('todas');
  const [ordenacao, setOrdenacao] = useState('criacao');
  const [notificacao, setNotificacao] = useState('');

  const exibirNotificacao = (mensagem) => {
    setNotificacao(mensagem);
    setTimeout(() => {
      setNotificacao('');
    }, 3000);
  };

  function adicionarTarefa() {
    if (tarefa.trim() === '') {
      exibirNotificacao('Por favor, digite uma tarefa válida.');
      return;
    }
    setLista([...lista, { texto: tarefa, concluida: false }]);
    setTarefa('');
    exibirNotificacao('Tarefa adicionada com sucesso!');
  }

  function alternarConclusao(index) {
    const novaLista = [...lista];
    novaLista[index].concluida = !novaLista[index].concluida;
    setLista(novaLista);
    exibirNotificacao('Status da tarefa atualizado!');
  }

  function removerTarefa(index) {
    const indiceReal = lista.findIndex(item => item === listaOrdenada[index]);
    setLista(lista.filter((_, i) => i !== indiceReal));
    exibirNotificacao('Tarefa removida com sucesso!');
  }

  function iniciarEdicao(index) {
    const indiceReal = lista.findIndex(item => item === listaOrdenada[index]);
    setEditandoIndex(indiceReal);
    setNovoTexto(lista[indiceReal].texto);
  }

  function salvarEdicao(index) {
    if (novoTexto.trim() === '') {
      exibirNotificacao('O texto da tarefa não pode ser vazio.');
      return;
    }
    const indiceReal = lista.findIndex(item => item === listaOrdenada[index]);
    const novaLista = [...lista];
    novaLista[indiceReal].texto = novoTexto;
    setLista(novaLista); 
    setEditandoIndex(null);
    setNovoTexto('');
    exibirNotificacao('Tarefa atualizada com sucesso!');
  }

  function cancelarEdicao() {
    setEditandoIndex(null);
    setNovoTexto('');
  }

  function limparTodas() {
    if (window.confirm('Tem certeza que deseja apagar todas as tarefas?')) {
      setLista([]);
      exibirNotificacao('Todas as tarefas foram removidas!');
    }
  }

  function marcarTodasConcluidas() {
    const novaLista = lista.map(tarefa => ({ ...tarefa, concluida: true }));
    setLista(novaLista);
    exibirNotificacao('Todas as tarefas foram marcadas como concluídas!');
  }
  
  const listaFiltrada = lista.filter(item => {
    if (filtro === 'concluidas') {
      return item.concluida;
    }
    if (filtro === 'pendentes') {
      return !item.concluida;
    }
    return true;
  });

  const listaOrdenada = [...listaFiltrada].sort((a, b) => {
    if (ordenacao === 'status') {
      return a.concluida - b.concluida;
    }
    if (ordenacao === 'alfabetica') {
      return a.texto.localeCompare(b.texto);
    }
    return 0;
  });

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>
      
      {}
      {notificacao && <div className="notificacao">{notificacao}</div>}

      <div className="input-area">
        <input
          type="text"
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          placeholder="Digite uma tarefa..."
        />
        <button onClick={adicionarTarefa}>Adicionar</button>
      </div>

      <div className="controles">
        <div className="filtros">
          <span>Filtrar:</span>
          <button onClick={() => setFiltro('todas')}>Todas</button>
          <button onClick={() => setFiltro('concluidas')}>Concluídas</button>
          <button onClick={() => setFiltro('pendentes')}>Pendentes</button>
        </div>
        
        <div className="ordenacao">
          <span>Ordenar:</span>
          <button onClick={() => setOrdenacao('criacao')}>Criação</button>
          <button onClick={() => setOrdenacao('status')}>Status</button>
          <button onClick={() => setOrdenacao('alfabetica')}>Alfabética</button>
        </div>
      </div>
      
      {}
      <div className="acoes-massa">
        <button onClick={marcarTodasConcluidas}>Marcar Todas como Concluídas</button>
        <button onClick={limparTodas}>Limpar Todas</button>
      </div>

      <ul>
        {listaOrdenada.map((item, index) => {
          const indiceReal = lista.findIndex(tarefaOriginal => tarefaOriginal.texto === item.texto && tarefaOriginal.concluida === item.concluida);
          return (
            <li key={indiceReal} className={item.concluida ? 'concluida' : ''}>
              {editandoIndex === indiceReal ? (
                <>
                  <input
                    type="text"
                    value={novoTexto}
                    onChange={(e) => setNovoTexto(e.target.value)}
                  />
                  <button onClick={() => salvarEdicao(indiceReal)}>Salvar</button>
                  <button onClick={cancelarEdicao}>Cancelar</button>
                </>
              ) : (
                <>
                  <span onClick={() => alternarConclusao(indiceReal)}>{item.texto}</span>
                  <button onClick={() => iniciarEdicao(index)}>Editar</button>
                  <button onClick={() => removerTarefa(index)}>Remover</button>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}