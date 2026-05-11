(function () {
  // Elementos
  const modal = document.getElementById("modal-incentivo");
  const btnHeroDoar = document.getElementById("btn-hero-doar");
  const btnNavDoarLink = document.getElementById("botao-doar-nav-link");
  const fecharModalBtn = document.getElementById("fechar-modal-btn");
  const btnBuscarPostos = document.getElementById("btn-buscar-postos");
  const listaPostosDiv = document.getElementById("lista-postos");
  const erroLocalP = document.getElementById("erro-local");

  // Abrir modal (incentivo)
  function abrirModal() {
    modal.style.display = "flex";
  }

  function fecharModal() {
    modal.style.display = "none";
  }

  btnHeroDoar.addEventListener("click", abrirModal);
  if (btnNavDoarLink)
    btnNavDoarLink.addEventListener("click", (e) => {
      e.preventDefault();
      abrirModal();
    });
  fecharModalBtn.addEventListener("click", fecharModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) fecharModal();
  });

  // Função para mostrar postos de doação simulados (baseado em geolocalização simulada ou lista fixa com cidades)
  // De forma humanizada, vamos mostrar unidades conforme região detectada ou sugerir locais padrão.
  // Mas usaremos geolocation real para trazer mensagem personalizada (simulando encontro de unidades).
  function exibirPostos(enderecoSugerido = null, listaHemocentros = null) {
    listaPostosDiv.style.display = "block";
    listaPostosDiv.innerHTML = "";
    erroLocalP.innerText = "";

    if (listaHemocentros && listaHemocentros.length > 0) {
      listaHemocentros.forEach((unidade) => {
        const postoEl = document.createElement("div");
        postoEl.className = "posto";
        postoEl.innerHTML = `<span>🏥</span><div><div class="posto-nome">${unidade.nome}</div><div class="posto-end">${unidade.endereco}</div><div>📞 ${unidade.telefone}</div></div>`;
        listaPostosDiv.appendChild(postoEl);
      });
    } else if (enderecoSugerido) {
      // Caso de cidade detectada mas sem lista custom, mostra unidade padrão regional
      const postoPadrao = document.createElement("div");
      postoPadrao.className = "posto";
      postoPadrao.innerHTML = `<span>❤️</span><div><div class="posto-nome">Hemocentro Regional - ${enderecoSugerido}</div><div>Rua da Solidariedade, 123 - Centro</div><div>📞 (11) 98765-4321</div></div>`;
      listaPostosDiv.appendChild(postoPadrao);
      const postoAlternativo = document.createElement("div");
      postoAlternativo.className = "posto";
      postoAlternativo.innerHTML = `<span>🩸</span><div><div class="posto-nome">Unidade de Coleta Vida Vermelha</div><div>Av. do Amor, 980 - Bairro Esperança</div><div>📞 (11) 3344-5566</div></div>`;
      listaPostosDiv.appendChild(postoAlternativo);
    } else {
      // lista fixa de apoio nacional
      const unidadesNacionais = [
        {
          nome: "Hemocentro de São Paulo",
          endereco: "Av. Dr. Enéas de Carvalho Aguiar, 255 - Cerqueira César",
          telefone: "(11) 3061-7000",
        },
        {
          nome: "Hemorio - Rio de Janeiro",
          endereco: "Rua Frei Caneca, 8 - Centro",
          telefone: "(21) 2332-8000",
        },
        {
          nome: "Fundação Hemominas - BH",
          endereco: "Alameda Ezequiel Dias, 321 - Centro",
          telefone: "(31) 3245-6000",
        },
        {
          nome: "Hemoba - Salvador",
          endereco: "Av. Tancredo Neves, 400 - Caminho das Árvores",
          telefone: "(71) 3116-2600",
        },
      ];
      unidadesNacionais.forEach((un) => {
        const postoEl = document.createElement("div");
        postoEl.className = "posto";
        postoEl.innerHTML = `<span>📍</span><div><div class="posto-nome">${un.nome}</div><div>${un.endereco}</div><div>📞 ${un.telefone}</div></div>`;
        listaPostosDiv.appendChild(postoEl);
      });
    }
  }

  // Simular localização e sugerir hemocentros próximos
  function buscarPostosPorLocalizacao() {
    listaPostosDiv.style.display = "none";
    erroLocalP.innerText = "🔄 Localizando hemocentros próximos...";

    if (!navigator.geolocation) {
      erroLocalP.innerText =
        "⚠️ Seu navegador não suporta geolocalização. Exibindo unidades referenciais.";
      exibirPostos(null, null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Simulação humanizada: com base na latitude/longitude vamos sugerir uma cidade amigável e postos reais próximos (mock regional)
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        // Apenas para demonstrar personalização, determinaremos uma região aproximada (Brasil)
        let cidadeDetectada = "sua região";
        if (lat < -23 && lat > -24) cidadeDetectada = "São Paulo, SP";
        else if (lat < -22 && lat > -23.2)
          cidadeDetectada = "Rio de Janeiro, RJ";
        else if (lat < -19 && lat > -20) cidadeDetectada = "Belo Horizonte, MG";
        else if (lat < -12 && lat > -13) cidadeDetectada = "Salvador, BA";
        else if (lat < -15 && lat > -16) cidadeDetectada = "Brasília, DF";
        else cidadeDetectada = "sua cidade";

        // Monta postos personalizados para essa cidade
        const hemocentrosProximos = [
          {
            nome: `Hemocentro Regional de ${cidadeDetectada}`,
            endereco: "Av. Principal, 500 - Centro",
            telefone: "(xx) 9999-8888",
          },
          {
            nome: "Unidade Móvel de Coleta - Próximo a você",
            endereco: "Praça da Solidariedade, s/n",
            telefone: "0800 123 1111",
          },
          {
            nome: `Hospital Geral - Serviço de Hemoterapia ${cidadeDetectada}`,
            endereco: "Rua da Fraternidade, 200",
            telefone: "(xx) 3456-7890",
          },
        ];
        erroLocalP.innerText = `✅ Encontramos unidades próximas a ${cidadeDetectada}! Agende sua doação.`;
        exibirPostos(null, hemocentrosProximos);
      },
      (error) => {
        console.warn("Erro geolocalização: ", error);
        erroLocalP.innerText =
          "🔴 Não foi possível acessar sua localização. Exibindo hemocentros de referência nacional.";
        exibirPostos(null, null); // exibe lista padrão
      },
    );
  }

  // Evento do botão buscar postos
  btnBuscarPostos.addEventListener("click", () => {
    buscarPostosPorLocalizacao();
  });

  // Ao carregar a página, preparar pequeno incentivo com um toast suave (mensagem opcional)
  // Não poluímos a tela, mas podemos exibir alerta amigável de boas vindas? vamos exibir só um console não intrusivo.
  // Adicional, esconder o container de postos inicialmente
  listaPostosDiv.style.display = "none";

  // Link âncoras suave (opcional)
  document.querySelectorAll('.menu a[href^="#"]').forEach((anchor) => {
    if (anchor.getAttribute("href") !== "#") {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        const targetElem = document.querySelector(targetId);
        if (targetElem) {
          e.preventDefault();
          targetElem.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  });
  // Ajuste do link do hero também incentivo, mas já está ok.
  // Deixar um efeito de "bem-vindo" humanizado com pequena notificação no console ou um alert? mas sem incomodar.
  // Para dar mais acolhimento, pequeno aviso no carregamento caso a pessoa queira doar.
  setTimeout(() => {
    if (!sessionStorage.getItem("welcomeVida")) {
      sessionStorage.setItem("welcomeVida", "true");
      // mensagem estilosa que some depois de 3 segundos (não modal)
      const toast = document.createElement("div");
      toast.innerText = "🩸 Doe sangue, doe amor. Sua doação é vida.";
      toast.style.position = "fixed";
      toast.style.bottom = "20px";
      toast.style.left = "20px";
      toast.style.backgroundColor = "#d42e2e";
      toast.style.color = "white";
      toast.style.padding = "12px 20px";
      toast.style.borderRadius = "40px";
      toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
      toast.style.fontWeight = "500";
      toast.style.zIndex = "999";
      toast.style.fontSize = "0.9rem";
      document.body.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 4000);
    }
  }, 800);
})();
