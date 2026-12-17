/* Converte o tamanho em bytes para megabytes binários com duas casas decimais. */
    function formatarMegabytes(tamanhoEmBytes) {
      return (tamanhoEmBytes / (1024 * 1024)).toFixed(2) + " MB";
    }

    /* Cria uma linha segura usando texto simples, sem interpretar nomes como HTML. */
    function criarLinhaDoArquivo(arquivo) {
      const linha = document.createElement("div");
      const nome = document.createElement("span");
      const tamanho = document.createElement("span");

      linha.className = "file-row";
      nome.className = "file-name";
      nome.textContent = arquivo.name;
      tamanho.className = "file-size";
      tamanho.textContent = formatarMegabytes(arquivo.size);

      linha.append(nome, tamanho);
      return linha;
    }

    /* Atualiza os três cartões a partir da lista ordenada por tamanho. */
    function exibirGrupos(arquivosOrdenados) {
      const total = arquivosOrdenados.length;
      const tamanhoBase = Math.floor(total / 3);
      const sobra = total % 3;

      /* Distribui as sobras começando pelo grupo mais pesado. */
      const quantidades = [
        tamanhoBase + (sobra > 0 ? 1 : 0),
        tamanhoBase + (sobra > 1 ? 1 : 0),
        tamanhoBase
      ];
      let inicio = 0;

      quantidades.forEach((quantidade, indice) => {
        const numeroGrupo = indice + 1;
        const lista = document.getElementById(`grupo-${numeroGrupo}-lista`);
        const contador = document.getElementById(`grupo-${numeroGrupo}-contagem`);
        const arquivosDoGrupo = arquivosOrdenados.slice(inicio, inicio + quantidade);
        inicio += quantidade;

        /* Atualiza a contagem com singular ou plural em português. */
        contador.textContent = `${quantidade} ${quantidade === 1 ? "arquivo" : "arquivos"}`;
        lista.replaceChildren();

        /* Indica quando um grupo não recebeu arquivos. */
        if (arquivosDoGrupo.length === 0) {
          const vazio = document.createElement("p");
          vazio.className = "empty-group";
          vazio.textContent = "Nenhum arquivo neste grupo";
          lista.append(vazio);
          return;
        }

        /* Exibe apenas nome e tamanho; não abre nem lê o conteúdo. */
        arquivosDoGrupo.forEach((arquivo) => lista.append(criarLinhaDoArquivo(arquivo)));
      });
    }

    /* Recebe a seleção e utiliza exclusivamente File.name e File.size. */
    document.getElementById("video-files").addEventListener("change", (evento) => {
      const arquivos = Array.from(evento.target.files || []).map((arquivo) => ({
        name: arquivo.name,
        size: arquivo.size
      }));
      const contador = document.getElementById("selection-count");
      const avisoVazio = document.getElementById("empty-state");

      /* Ordena em ordem decrescente de bytes, mantendo empatados próximos. */
      arquivos.sort((arquivoA, arquivoB) => arquivoB.size - arquivoA.size);

      if (arquivos.length === 0) {
        contador.textContent = "Nenhum arquivo selecionado";
        avisoVazio.hidden = false;
        exibirGrupos([]);
        return;
      }

      contador.textContent = `${arquivos.length} ${arquivos.length === 1 ? "arquivo selecionado" : "arquivos selecionados"}`;
      avisoVazio.hidden = true;
      exibirGrupos(arquivos);
    });

/* Guarda somente os nomes escolhidos para a simulação; nunca lê o conteúdo dos arquivos. */
let nomesParaRenomear = [];

function obterExtensaoDoNome(nome) {
  const ponto = nome.lastIndexOf(".");
  return ponto > 0 && ponto < nome.length - 1 ? nome.slice(ponto) : "";
}

function exibirLinhaVaziaDaRenomeacao(mensagem) {
  const linha = document.createElement("tr");
  const celula = document.createElement("td");
  celula.className = "rename-empty";
  celula.colSpan = 2;
  celula.textContent = mensagem;
  linha.append(celula);
  document.getElementById("rename-results").append(linha);
}

/* Atualiza a prévia usando exclusivamente o nome do arquivo e os campos do usuário. */
function atualizarSimulacaoDeRenomeacao() {
  const base = document.getElementById("rename-base").value.trim();
  const campoDigitos = document.getElementById("rename-digits");
  const quantidadeDigitos = Number(campoDigitos.value);
  const total = nomesParaRenomear.length;
  const contador = document.getElementById("rename-selection-count");
  const resumo = document.getElementById("rename-result-count");
  const resultados = document.getElementById("rename-results");

  contador.textContent = total === 0
    ? "Nenhum arquivo selecionado"
    : `${total} ${total === 1 ? "arquivo selecionado" : "arquivos selecionados"}`;
  resultados.replaceChildren();

  if (total === 0) {
    resumo.textContent = "A extensão original será mantida na simulação.";
    exibirLinhaVaziaDaRenomeacao("Selecione arquivos e informe um nome base para gerar a prévia.");
    return;
  }

  if (!base) {
    resumo.textContent = `${total} ${total === 1 ? "arquivo selecionado" : "arquivos selecionados"}. Digite um nome base para gerar a prévia.`;
    exibirLinhaVaziaDaRenomeacao("Digite o nome base para visualizar os novos nomes.");
    return;
  }

  if (!Number.isInteger(quantidadeDigitos) || quantidadeDigitos < 1 || quantidadeDigitos > 12) {
    resumo.textContent = "Escolha de 1 a 12 dígitos para a numeração.";
    exibirLinhaVaziaDaRenomeacao("Informe uma quantidade válida de dígitos.");
    return;
  }

  nomesParaRenomear.forEach((nomeAntigo, indice) => {
    const extensao = obterExtensaoDoNome(nomeAntigo);
    const numero = String(indice + 1).padStart(quantidadeDigitos, "0");
    const nomeNovo = `${base} ${numero}${extensao}`;
    const linha = document.createElement("tr");
    const celulaAntiga = document.createElement("td");
    const celulaNova = document.createElement("td");

    celulaAntiga.textContent = nomeAntigo;
    celulaNova.textContent = nomeNovo;
    linha.append(celulaAntiga, celulaNova);
    resultados.append(linha);
  });

  resumo.textContent = `${total} ${total === 1 ? "nome simulado" : "nomes simulados"}. A extensão original será mantida.`;
}

/* As abas alternam os painéis sem recarregar a página. */
const botoesDasAbas = Array.from(document.querySelectorAll('[role="tab"]'));

function ativarAba(botao, moverFoco = false) {
  botoesDasAbas.forEach((aba) => {
    const selecionada = aba === botao;
    aba.setAttribute("aria-selected", String(selecionada));
    aba.tabIndex = selecionada ? 0 : -1;
    document.getElementById(aba.getAttribute("aria-controls")).hidden = !selecionada;
  });
  if (moverFoco) botao.focus();
}

botoesDasAbas.forEach((aba) => {
  aba.addEventListener("click", () => ativarAba(aba));
});

document.querySelector('[role="tablist"]').addEventListener("keydown", (evento) => {
  const indiceAtual = botoesDasAbas.indexOf(document.activeElement);
  if (evento.key !== "ArrowRight" && evento.key !== "ArrowLeft") return;
  evento.preventDefault();
  const direcao = evento.key === "ArrowRight" ? 1 : -1;
  const proximoIndice = (indiceAtual + direcao + botoesDasAbas.length) % botoesDasAbas.length;
  ativarAba(botoesDasAbas[proximoIndice], true);
});

/* A seleção da segunda aba consulta somente File.name e mantém a extensão original. */
document.getElementById("rename-files").addEventListener("change", (evento) => {
  nomesParaRenomear = Array.from(evento.target.files || []).map((arquivo) => arquivo.name);
  atualizarSimulacaoDeRenomeacao();
});
document.getElementById("rename-base").addEventListener("input", atualizarSimulacaoDeRenomeacao);
document.getElementById("rename-digits").addEventListener("input", atualizarSimulacaoDeRenomeacao);
atualizarSimulacaoDeRenomeacao();