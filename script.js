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
