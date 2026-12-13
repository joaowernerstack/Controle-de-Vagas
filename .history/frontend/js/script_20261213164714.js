
const modal = document.getElementById("modal");
const form = document.getElementById("vacancyForm");
const grid = document.getElementById("vacanciesGrid");
const emptyState = document.getElementById("emptyState");

const searchInput = document.getElementById("searchInput");
const filterStatus = document.getElementById("filterStatus");

const openModal = document.getElementById("openModal");
const openModal2 = document.getElementById("openModal2");

let vagas = JSON.parse(localStorage.getItem("controleVagas")) || [
    { id: 1, numero: "V-001", local: "Setor A", status: "disponivel" },
    { id: 2, numero: "V-002", local: "Setor A", status: "ocupada" },
    { id: 3, numero: "V-003", local: "Setor A", status: "disponivel" },
    { id: 4, numero: "V-004", local: "Setor B", status: "reservada" },
    { id: 5, numero: "V-005", local: "Setor B", status: "ocupada" },
    { id: 6, numero: "V-006", local: "Setor B", status: "disponivel" },
    { id: 7, numero: "V-007", local: "Setor C", status: "disponivel" },
    { id: 8, numero: "V-008", local: "Setor C", status: "reservada" }
];

const nomesStatus = {
    disponivel: "Disponível",
    ocupada: "Ocupada",
    reservada: "Reservada"
};

function salvarDados() {
    localStorage.setItem("controleVagas", JSON.stringify(vagas));
}

function atualizarPainel() {
    const total = vagas.length;
    const disponiveis = vagas.filter(v => v.status === "disponivel").length;
    const ocupadas = vagas.filter(v => v.status === "ocupada").length;
    const reservadas = vagas.filter(v => v.status === "reservada").length;

    document.getElementById("totalVagas").textContent = total;
    document.getElementById("disponiveis").textContent = disponiveis;
    document.getElementById("ocupadas").textContent = ocupadas;
    document.getElementById("reservadas").textContent = reservadas;

    document.getElementById("legendAvailable").textContent = disponiveis;
    document.getElementById("legendOccupied").textContent = ocupadas;
    document.getElementById("legendReserved").textContent = reservadas;

    const percentual = total > 0
        ? Math.round(((ocupadas + reservadas) / total) * 100)
        : 0;

    document.getElementById("occupancyPercent").textContent = percentual + "%";

    document.getElementById("progressCircle").style.background =
        `conic-gradient(var(--primary) ${percentual * 3.6}deg, #edf0f6 0deg)`;
}

function renderizarVagas() {
    const pesquisa = searchInput.value.toLowerCase().trim();
    const filtro = filterStatus.value;

    const filtradas = vagas.filter(vaga => {
        const correspondePesquisa =
            vaga.numero.toLowerCase().includes(pesquisa) ||
            vaga.local.toLowerCase().includes(pesquisa);

        const correspondeStatus =
            filtro === "todas" || vaga.status === filtro;

        return correspondePesquisa && correspondeStatus;
    });

    grid.innerHTML = "";

    emptyState.hidden = filtradas.length !== 0;

    filtradas.forEach(vaga => {
        const card = document.createElement("article");
        card.className = "vacancy-card";

        const top = document.createElement("div");
        top.className = "vacancy-top";

        const numero = document.createElement("span");
        numero.className = "vacancy-number";
        numero.textContent = vaga.numero;

        const icone = document.createElement("i");
        icone.className = "fa-solid fa-car vacancy-car";

        top.append(numero, icone);

        const local = document.createElement("p");
        local.className = "vacancy-location";
        local.textContent = "Localização: " + vaga.local;

        const status = document.createElement("span");
        status.className = `vacancy-status status-${vaga.status}`;
        status.textContent = nomesStatus[vaga.status];

        const actions = document.createElement("div");
        actions.className = "vacancy-actions";

        const btnStatus = document.createElement("button");
        btnStatus.textContent = "Alterar status";
        btnStatus.addEventListener("click", () => alterarStatus(vaga.id));

        const btnExcluir = document.createElement("button");
        btnExcluir.className = "delete-btn";
        btnExcluir.innerHTML = '<i class="fa-solid fa-trash"></i>';
        btnExcluir.title = "Excluir vaga";
        btnExcluir.setAttribute("aria-label", "Excluir vaga " + vaga.numero);
        btnExcluir.addEventListener("click", () => excluirVaga(vaga.id));

        actions.append(btnStatus, btnExcluir);
        card.append(top, local, status, actions);
        grid.appendChild(card);
    });

    atualizarPainel();
}

function abrirModal() {
    form.reset();
    modal.classList.add("show");
    document.getElementById("vacancyNumber").focus();
}

function fecharModal() {
    modal.classList.remove("show");
}

openModal.addEventListener("click", abrirModal);
openModal2.addEventListener("click", abrirModal);

document.getElementById("closeModal").addEventListener("click", fecharModal);
document.getElementById("cancelModal").addEventListener("click", fecharModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) fecharModal();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") fecharModal();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const numero = document.getElementById("vacancyNumber").value.trim();
    const local = document.getElementById("vacancyLocation").value.trim();
    const status = document.getElementById("vacancyStatus").value;

    if (!numero || !local) return;

    const existe = vagas.some(v =>
        v.numero.toLowerCase() === numero.toLowerCase()
    );

    if (existe) {
        alert("Já existe uma vaga com essa identificação.");
        return;
    }

    vagas.push({
        id: Date.now(),
        numero,
        local,
        status
    });

    salvarDados();
    renderizarVagas();
    fecharModal();
});

function alterarStatus(id) {
    const vaga = vagas.find(v => v.id === id);
    if (!vaga) return;

    const opcoes = ["disponivel", "ocupada", "reservada"];
    const indiceAtual = opcoes.indexOf(vaga.status);

    vaga.status = opcoes[(indiceAtual + 1) % opcoes.length];

    salvarDados();
    renderizarVagas();
}

function excluirVaga(id) {
    const confirmar = confirm("Deseja realmente excluir esta vaga?");

    if (!confirmar) return;

    vagas = vagas.filter(v => v.id !== id);

    salvarDados();
    renderizarVagas();
}

searchInput.addEventListener("input", renderizarVagas);
filterStatus.addEventListener("change", renderizarVagas);

// Inicialização do sistema
renderizarVagas();
