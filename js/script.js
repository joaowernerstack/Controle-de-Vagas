const modal = document.getElementById("modal");
const form = document.getElementById("vacancyForm");
const grid = document.getElementById("vacanciesGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");
const filterModality = document.getElementById("filterModality");
const filterStage = document.getElementById("filterStage");
const modalTitle = document.getElementById("modalTitle");
const submitVacancy = document.getElementById("submitVacancy");
const storageMessage = document.getElementById("storageMessage");
const importData = document.getElementById("importData");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

const chaveArmazenamento = "controleVagasEmprego_v1";
const chaveTema = "controleVagasTema";
const statusValidos = ["aberta", "pausada", "encerrada"];
const modalidadesValidas = ["presencial", "hibrido", "remoto"];
const contratosValidos = ["clt", "pj", "estagio", "aprendiz", "temporario", "freelancer", "outro"];
const etapasValidas = ["triagem", "entrevista", "teste", "proposta", "contratada"];
const nomesStatus = {
    aberta: "Aberta",
    pausada: "Em pausa",
    encerrada: "Encerrada"
};
const nomesModalidade = {
    presencial: "Presencial",
    hibrido: "Híbrido",
    remoto: "Remoto"
};
const nomesContrato = {
    clt: "CLT",
    pj: "PJ",
    estagio: "Estágio",
    aprendiz: "Jovem aprendiz",
    temporario: "Temporário",
    freelancer: "Freelancer",
    outro: "Outro"
};
const nomesEtapa = {
    triagem: "Triagem",
    entrevista: "Entrevista",
    teste: "Teste / avaliação",
    proposta: "Proposta",
    contratada: "Contratada"
};
const camposTexto = [
    "titulo",
    "empresa",
    "plataforma",
    "area",
    "local",
    "salario",
    "descricao",
    "responsabilidades",
    "requisitos",
    "beneficios",
    "observacoes",
    "prazo",
    "dataRetorno",
    "proximaAcao",
    "retornoEsperado"
];
const camposFormulario = {
    vacancyTitle: "titulo",
    vacancyCompany: "empresa",
    vacancyPlatform: "plataforma",
    vacancyArea: "area",
    vacancyLocation: "local",
    vacancyContract: "contrato",
    vacancyModality: "modalidade",
    vacancySalary: "salario",
    vacancyDeadline: "prazo",
    vacancyStatus: "status",
    vacancyStage: "etapa",
    vacancyNextAction: "proximaAcao",
    vacancyReturnDate: "dataRetorno",
    vacancyExpectedResult: "retornoEsperado",
    vacancyDescription: "descricao",
    vacancyResponsibilities: "responsabilidades",
    vacancyRequirements: "requisitos",
    vacancyBenefits: "beneficios",
    vacancyNotes: "observacoes"
};
const vagasIniciais = [
    {
        id: "demo-1",
        titulo: "Desenvolvedor(a) Front-end Pleno",
        empresa: "Estúdio Aurora",
        area: "Tecnologia",
        local: "São Paulo, SP",
        contrato: "clt",
        modalidade: "hibrido",
        salario: "R$ 6.000 a R$ 8.000",
        prazo: "",
        status: "aberta",
        etapa: "entrevista",
        proximaAcao: "Agendar entrevista técnica",
        retornoEsperado: "Confirmar aderência técnica e disponibilidade para iniciar.",
        descricao: "Buscamos uma pessoa desenvolvedora para criar experiências web acessíveis, rápidas e fáceis de usar.",
        responsabilidades: "Construir interfaces com JavaScript; colaborar com design e produto; revisar código.",
        requisitos: "Experiência com HTML, CSS e JavaScript; atenção a acessibilidade e experiência do usuário.",
        beneficios: "Vale-refeição, plano de saúde e horário flexível.",
        observacoes: "Exemplo de demonstração — edite ou exclua este registro."
    },
    {
        id: "demo-2",
        titulo: "Assistente Administrativo",
        empresa: "Grupo Horizonte",
        area: "Administrativo",
        local: "Campinas, SP",
        contrato: "clt",
        modalidade: "presencial",
        salario: "R$ 2.500 a R$ 3.000",
        prazo: "",
        status: "aberta",
        etapa: "triagem",
        proximaAcao: "Revisar currículos recebidos",
        retornoEsperado: "Selecionar candidatos alinhados às atividades administrativas.",
        descricao: "Apoio às rotinas administrativas, organização de documentos e atendimento às áreas internas.",
        responsabilidades: "Atualizar planilhas, organizar arquivos e apoiar o time financeiro.",
        requisitos: "Ensino médio completo e conhecimento básico de planilhas.",
        beneficios: "Vale-transporte e vale-refeição.",
        observacoes: "Exemplo de demonstração — edite ou exclua este registro."
    },
    {
        id: "demo-3",
        titulo: "Analista de Marketing Digital",
        empresa: "Nuvem Criativa",
        area: "Marketing",
        local: "Remoto",
        contrato: "pj",
        modalidade: "remoto",
        salario: "A combinar",
        prazo: "",
        status: "pausada",
        etapa: "teste",
        proximaAcao: "Retomar avaliação de resultados",
        retornoEsperado: "Definir o perfil para a próxima fase da campanha.",
        descricao: "Planejar campanhas digitais e acompanhar os resultados dos canais de aquisição.",
        responsabilidades: "Criar calendários de conteúdo, analisar métricas e propor melhorias.",
        requisitos: "Experiência com marketing digital, conteúdo e análise de dados.",
        beneficios: "Trabalho remoto e verba anual para cursos.",
        observacoes: "Exemplo de demonstração — edite ou exclua este registro."
    },
    {
        id: "demo-4",
        titulo: "Estágio em Recursos Humanos",
        empresa: "Ponte Pessoas",
        area: "Recursos Humanos",
        local: "Curitiba, PR",
        contrato: "estagio",
        modalidade: "hibrido",
        salario: "R$ 1.500",
        prazo: "",
        status: "encerrada",
        etapa: "contratada",
        proximaAcao: "Arquivar o processo",
        retornoEsperado: "Registrar os resultados finais e confirmar a integração.",
        descricao: "Oportunidade para apoiar os processos de recrutamento e desenvolvimento de pessoas.",
        responsabilidades: "Agendar entrevistas, atualizar controles e apoiar ações de integração.",
        requisitos: "Estar cursando Psicologia, Administração ou áreas relacionadas.",
        beneficios: "Auxílio-transporte e bolsa de estudos.",
        observacoes: "Exemplo de demonstração — edite ou exclua este registro."
    }
];

let vagas = carregarDados();
let vagaEmEdicao = null;

function normalizarVagas(dados) {
    if (!Array.isArray(dados)) return null;

    const ids = new Set();
    const resultado = [];
    for (const vaga of dados) {
        if (
            !vaga ||
            !(typeof vaga.id === "string" || (typeof vaga.id === "number" && Number.isFinite(vaga.id))) ||
            typeof vaga.titulo !== "string" || !vaga.titulo.trim() ||
            typeof vaga.empresa !== "string" || !vaga.empresa.trim() ||
            !statusValidos.includes(vaga.status)
        ) return null;

        const id = String(vaga.id);
        const contrato = vaga.contrato === undefined ? "outro" : vaga.contrato;
        const modalidade = vaga.modalidade === undefined ? "presencial" : vaga.modalidade;
        const etapa = vaga.etapa === undefined ? "triagem" : vaga.etapa;
        if (ids.has(id) || !contratosValidos.includes(contrato) || !modalidadesValidas.includes(modalidade) || !etapasValidas.includes(etapa)) return null;

        const registro = {
            id: vaga.id,
            titulo: vaga.titulo.trim(),
            empresa: vaga.empresa.trim(),
            contrato,
            modalidade,
            status: vaga.status,
            etapa
        };
        for (const campo of camposTexto) {
            if (campo === "titulo" || campo === "empresa") continue;
            if (vaga[campo] !== undefined && typeof vaga[campo] !== "string") return null;
            registro[campo] = (vaga[campo] || "").trim();
        }
        ids.add(id);
        resultado.push(registro);
    }
    return resultado;
}

function carregarDados() {
    try {
        const dadosSalvos = localStorage.getItem(chaveArmazenamento);
        if (dadosSalvos === null) return vagasIniciais;

        const dados = normalizarVagas(JSON.parse(dadosSalvos));
        if (!dados) throw new Error("Os dados salvos não estão em um formato válido.");
        return dados;
    } catch (error) {
        console.error("Não foi possível carregar as vagas salvas.", error);
        window.setTimeout(() => {
            alert("Não foi possível carregar as oportunidades salvas. O sistema iniciou com exemplos; importe um backup válido para recuperar seus dados.");
        }, 0);
        return vagasIniciais;
    }
}

function salvarDados() {
    try {
        localStorage.setItem(chaveArmazenamento, JSON.stringify(vagas));
        storageMessage.textContent = "Salvo neste navegador.";
        window.setTimeout(() => {
            storageMessage.textContent = "";
        }, 3000);
    } catch (error) {
        console.error("Não foi possível salvar as vagas.", error);
        storageMessage.textContent = "Falha ao salvar. Exporte um backup e verifique o espaço disponível.";
        alert("Não foi possível salvar os dados neste navegador. Exporte um backup e verifique o espaço disponível.");
    }
}

function atualizarPainel() {
    const total = vagas.length;
    const abertas = vagas.filter(vaga => vaga.status === "aberta").length;
    const pausadas = vagas.filter(vaga => vaga.status === "pausada").length;
    const encerradas = vagas.filter(vaga => vaga.status === "encerrada").length;

    document.getElementById("totalVagas").textContent = total;
    document.getElementById("abertas").textContent = abertas;
    document.getElementById("pausadas").textContent = pausadas;
    document.getElementById("encerradas").textContent = encerradas;
    document.getElementById("legendOpen").textContent = abertas;
    document.getElementById("legendPaused").textContent = pausadas;
    document.getElementById("legendClosed").textContent = encerradas;

    const percentual = total ? Math.round((abertas / total) * 100) : 0;
    document.getElementById("openPercent").textContent = `${percentual}%`;
    document.getElementById("progressCircle").style.background =
        `conic-gradient(var(--primary) ${percentual * 3.6}deg, var(--progress-track) 0deg)`;
}

function criarTexto(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    elemento.textContent = texto;
    return elemento;
}

function adicionarDetalhe(container, rotulo, texto) {
    if (!texto) return;
    const item = document.createElement("div");
    item.className = "detail-item";
    item.append(criarTexto("strong", "", rotulo), criarTexto("p", "", texto));
    container.appendChild(item);
}

function formatarPrazo(prazo) {
    if (!prazo) return "";
    const [ano, mes, dia] = prazo.split("-");
    return `${dia}/${mes}/${ano}`;
}

function criarCartao(vaga) {
    const card = document.createElement("article");
    card.className = "vacancy-card";

    const top = document.createElement("div");
    top.className = "vacancy-top";
    const titulo = criarTexto("h4", "vacancy-title", vaga.titulo);
    const situacao = document.createElement("select");
    situacao.className = `vacancy-status status-${vaga.status}`;
    situacao.setAttribute("aria-label", `Situação da vaga ${vaga.titulo}`);
    for (const [valor, nome] of Object.entries(nomesStatus)) {
        const opcao = document.createElement("option");
        opcao.value = valor;
        opcao.textContent = nome;
        opcao.selected = valor === vaga.status;
        situacao.appendChild(opcao);
    }
    situacao.addEventListener("change", () => {
        vaga.status = situacao.value;
        salvarDados();
        renderizarVagas();
    });
    top.append(titulo, situacao);

    const empresa = criarTexto("p", "vacancy-company", vaga.empresa);
    const etiquetas = document.createElement("div");
    etiquetas.className = "vacancy-tags";
    if (vaga.area) etiquetas.appendChild(criarTexto("span", "vacancy-tag", vaga.area));
    if (vaga.plataforma) etiquetas.appendChild(criarTexto("span", "vacancy-tag", `Em ${vaga.plataforma}`));
    etiquetas.appendChild(criarTexto("span", "vacancy-tag", nomesContrato[vaga.contrato]));
    etiquetas.appendChild(criarTexto("span", "vacancy-tag", nomesModalidade[vaga.modalidade]));

    const local = vaga.local || (vaga.modalidade === "remoto" ? "Trabalho remoto" : "Local não informado");
    const localizacao = criarTexto("p", "vacancy-location", "");
    const localIcone = document.createElement("i");
    localIcone.className = "fa-solid fa-location-dot";
    localizacao.append(localIcone, document.createTextNode(` ${local}`));

    const salario = criarTexto("p", "vacancy-salary", vaga.salario || "Salário não informado");
    const salarioIcone = document.createElement("i");
    salarioIcone.className = "fa-solid fa-sack-dollar";
    salario.prepend(salarioIcone, document.createTextNode(" "));

    const etapa = document.createElement("div");
    etapa.className = "vacancy-stage";
    const etapaTexto = criarTexto("span", "stage-label", nomesEtapa[vaga.etapa || "triagem"]);
    const etapaIndice = etapasValidas.indexOf(vaga.etapa || "triagem");
    etapa.style.setProperty("--stage-progress", `${((etapaIndice + 1) / etapasValidas.length) * 100}%`);
    etapa.append(criarTexto("strong", "", "Etapa atual"), etapaTexto);
    if (vaga.proximaAcao) etapa.appendChild(criarTexto("small", "", `Próxima ação: ${vaga.proximaAcao}`));
    if (vaga.dataRetorno) etapa.appendChild(criarTexto("small", "", `Retorno previsto para: ${formatarPrazo(vaga.dataRetorno)}`));

    const preview = criarTexto("p", "vacancy-description", vaga.descricao);
    const detalhes = document.createElement("details");
    detalhes.className = "vacancy-details";
    const resumo = criarTexto("summary", "", "Ver descrição completa e observações");
    const conteudoDetalhes = document.createElement("div");
    conteudoDetalhes.className = "vacancy-detail-list";
    adicionarDetalhe(conteudoDetalhes, "Descrição da vaga", vaga.descricao);
    adicionarDetalhe(conteudoDetalhes, "Plataforma onde encontrou a vaga", vaga.plataforma);
    adicionarDetalhe(conteudoDetalhes, "Principais responsabilidades", vaga.responsabilidades);
    adicionarDetalhe(conteudoDetalhes, "Requisitos e qualificações", vaga.requisitos);
    adicionarDetalhe(conteudoDetalhes, "Benefícios", vaga.beneficios);
    adicionarDetalhe(conteudoDetalhes, "Observações internas", vaga.observacoes);
    adicionarDetalhe(conteudoDetalhes, "Próxima ação", vaga.proximaAcao);
    adicionarDetalhe(conteudoDetalhes, "Resultado esperado da etapa", vaga.retornoEsperado);
    if (vaga.dataRetorno) adicionarDetalhe(conteudoDetalhes, "Retorno previsto para", formatarPrazo(vaga.dataRetorno));
    if (vaga.prazo) adicionarDetalhe(conteudoDetalhes, "Prazo para candidatura", formatarPrazo(vaga.prazo));
    detalhes.append(resumo, conteudoDetalhes);

    const actions = document.createElement("div");
    actions.className = "vacancy-actions";
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.textContent = "Editar";
    btnEditar.setAttribute("aria-label", `Editar vaga ${vaga.titulo}`);
    btnEditar.addEventListener("click", () => editarVaga(vaga.id));

    const btnDuplicar = document.createElement("button");
    btnDuplicar.type = "button";
    btnDuplicar.className = "duplicate-btn";
    btnDuplicar.textContent = "Duplicar";
    btnDuplicar.setAttribute("aria-label", `Duplicar vaga ${vaga.titulo}`);
    btnDuplicar.addEventListener("click", () => duplicarVaga(vaga.id));

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "delete-btn";
    btnExcluir.textContent = "Excluir";
    btnExcluir.setAttribute("aria-label", `Excluir vaga ${vaga.titulo}`);
    btnExcluir.addEventListener("click", () => excluirVaga(vaga.id));
    actions.append(btnEditar, btnDuplicar, btnExcluir);

    card.append(top, empresa, etiquetas, localizacao, salario, etapa, preview, detalhes, actions);
    return card;
}

function renderizarVagas() {
    const pesquisa = searchInput.value.trim().toLocaleLowerCase("pt-BR");
    const statusSelecionado = filterStatus.value;
    const modalidadeSelecionada = filterModality.value;
    const etapaSelecionada = filterStage.value;
    const filtradas = vagas.filter(vaga => {
        const textoBusca = [
            vaga.titulo, vaga.empresa, vaga.area, vaga.local, vaga.salario,
            vaga.descricao, vaga.responsabilidades, vaga.requisitos, vaga.beneficios, vaga.observacoes,
            vaga.proximaAcao, vaga.retornoEsperado, vaga.plataforma, vaga.dataRetorno
        ].join(" ").toLocaleLowerCase("pt-BR");
        return textoBusca.includes(pesquisa) &&
            (statusSelecionado === "todas" || vaga.status === statusSelecionado) &&
            (modalidadeSelecionada === "todas" || vaga.modalidade === modalidadeSelecionada) &&
            (etapaSelecionada === "todas" || (vaga.etapa || "triagem") === etapaSelecionada);
    });

    grid.replaceChildren();
    emptyState.hidden = filtradas.length > 0;
    for (const vaga of filtradas) grid.appendChild(criarCartao(vaga));
    atualizarPainel();
}

function carregarTema() {
    try {
        const temaSalvo = localStorage.getItem(chaveTema);
        if (temaSalvo === "claro" || temaSalvo === "escuro") return temaSalvo;
    } catch (error) {
        console.error("Não foi possível carregar a preferência de tema.", error);
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
}

function aplicarTema(tema) {
    const temaEscuro = tema === "escuro";
    document.documentElement.dataset.theme = temaEscuro ? "escuro" : "claro";
    themeToggle.setAttribute("aria-pressed", String(temaEscuro));
    themeToggle.setAttribute("aria-label", `Ativar tema ${temaEscuro ? "claro" : "escuro"}`);
    themeToggle.title = `Ativar tema ${temaEscuro ? "claro" : "escuro"}`;
    themeIcon.className = `fa-solid ${temaEscuro ? "fa-sun" : "fa-moon"}`;
    themeLabel.textContent = `Tema ${temaEscuro ? "claro" : "escuro"}`;
}

themeToggle.addEventListener("click", () => {
    const tema = document.documentElement.dataset.theme === "escuro" ? "claro" : "escuro";
    aplicarTema(tema);
    try {
        localStorage.setItem(chaveTema, tema);
    } catch (error) {
        console.error("Não foi possível salvar a preferência de tema.", error);
        storageMessage.textContent = "Tema alterado, mas a preferência não pôde ser salva.";
    }
});

function preencherFormulario(vaga) {
    for (const [id, campo] of Object.entries(camposFormulario)) {
        document.getElementById(id).value = vaga[campo] || "";
    }
}

function abrirModal() {
    form.reset();
    vagaEmEdicao = null;
    modalTitle.textContent = "Cadastrar oportunidade";
    submitVacancy.textContent = "Cadastrar vaga";
    modal.classList.add("show");
    document.getElementById("vacancyTitle").focus();
}

function fecharModal() {
    modal.classList.remove("show");
    vagaEmEdicao = null;
}

function editarVaga(id) {
    const vaga = vagas.find(item => item.id === id);
    if (!vaga) return;
    vagaEmEdicao = id;
    preencherFormulario(vaga);
    modalTitle.textContent = "Editar oportunidade";
    submitVacancy.textContent = "Salvar alterações";
    modal.classList.add("show");
    document.getElementById("vacancyTitle").focus();
}

document.getElementById("openModal").addEventListener("click", abrirModal);
document.getElementById("openModal2").addEventListener("click", abrirModal);
document.getElementById("closeModal").addEventListener("click", fecharModal);
document.getElementById("cancelModal").addEventListener("click", fecharModal);

modal.addEventListener("click", event => {
    if (event.target === modal) fecharModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("show")) fecharModal();
});

form.addEventListener("submit", event => {
    event.preventDefault();
    const dados = {};
    for (const [id, campo] of Object.entries(camposFormulario)) {
        dados[campo] = document.getElementById(id).value.trim();
    }

    if (vagaEmEdicao !== null) {
        const vaga = vagas.find(item => item.id === vagaEmEdicao);
        if (!vaga) return;
        Object.assign(vaga, dados);
    } else {
        const id = typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        vagas.push({ id, ...dados });
    }

    salvarDados();
    renderizarVagas();
    fecharModal();
    form.reset();
});

function excluirVaga(id) {
    const vaga = vagas.find(item => item.id === id);
    if (!vaga || !confirm(`Deseja excluir a vaga "${vaga.titulo}"?`)) return;
    vagas = vagas.filter(item => item.id !== id);
    salvarDados();
    renderizarVagas();
}

function duplicarVaga(id) {
    const vaga = vagas.find(item => item.id === id);
    if (!vaga) return;
    const copia = JSON.parse(JSON.stringify(vaga));
    copia.id = typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    copia.titulo = `${copia.titulo} — cópia`;
    vagas.push(copia);
    salvarDados();
    renderizarVagas();
}

searchInput.addEventListener("input", renderizarVagas);
filterStatus.addEventListener("change", renderizarVagas);
filterModality.addEventListener("change", renderizarVagas);
document.querySelectorAll(".side-nav .menu-item").forEach(link => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".side-nav .menu-item").forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});
document.getElementById("clearFilters").addEventListener("click", () => {
    searchInput.value = "";
    filterStatus.value = "todas";
    filterModality.value = "todas";
    filterStage.value = "todas";
    renderizarVagas();
    searchInput.focus();
});

document.getElementById("exportData").addEventListener("click", () => {
    const arquivo = new Blob([JSON.stringify(vagas, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = `controle-de-vagas-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
});

document.getElementById("importDataButton").addEventListener("click", () => importData.click());
importData.addEventListener("change", async () => {
    const arquivo = importData.files[0];
    if (!arquivo) return;
    try {
        const dados = normalizarVagas(JSON.parse(await arquivo.text()));
        if (!dados) {
            alert("O arquivo não contém uma lista válida de oportunidades. Confira cargo, empresa, situação e se os identificadores não estão repetidos.");
            return;
        }
        if (!confirm(`Importar ${dados.length} vaga(s) e substituir os dados atuais? Esta ação não pode ser desfeita.`)) return;
        vagas = dados;
        salvarDados();
        renderizarVagas();
    } catch (error) {
        console.error("Não foi possível importar o backup.", error);
        alert("Não foi possível ler esse arquivo. Selecione um backup JSON válido.");
    } finally {
        importData.value = "";
    }
});

window.addEventListener("storage", event => {
    if (event.key !== chaveArmazenamento || event.newValue === null) return;
    try {
        const dados = normalizarVagas(JSON.parse(event.newValue));
        if (!dados) throw new Error("Os dados recebidos não são válidos.");
        vagas = dados;
        renderizarVagas();
        storageMessage.textContent = "Dados atualizados em outra aba.";
    } catch (error) {
        console.error("Não foi possível sincronizar os dados de outra aba.", error);
        storageMessage.textContent = "Falha ao sincronizar dados de outra aba.";
    }
});

aplicarTema(carregarTema());
renderizarVagas();
