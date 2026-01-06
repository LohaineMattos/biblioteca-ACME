const livros = [
    { id: 1, titulo: "Dom Quixote", autor: "Miguel de Cervantes" },
    { id: 2, titulo: "1984", autor: "George Orwell" },
    { id: 3, titulo: "A Revolução dos Bichos", autor: "George Orwell" },
    { id: 4, titulo: "O Pequeno Príncipe", autor: "Antoine de Saint-Exupéry" },
    { id: 5, titulo: "Orgulho e Preconceito", autor: "Jane Austen" },
    { id: 6, titulo: "O Hobbit", autor: "J.R.R. Tolkien" },
    { id: 7, titulo: "Moby Dick", autor: "Herman Melville" },
    { id: 8, titulo: "A Metamorfose", autor: "Franz Kafka" },
    { id: 9, titulo: "Grande Sertão: Veredas", autor: "João Guimarães Rosa" },
    { id: 10, titulo: "Harry Potter e a Pedra Filosofal", autor: "J.K. Rowling" }
];


let locacoes = JSON.parse(localStorage.getItem('locacoes')) || [
    { id: 1, livro: "Harry Potter e a Pedra Filosofal", locatario: "Ana", cpf: "30834974827", dataLocacao: "2025-04-23", dataDevolucao: "2025-05-23", devolvido: false, dataReal: null },
    { id: 2, livro: "Harry Potter e a Pedra Filosofal", locatario: "Marcelo", cpf: "30834974800", dataLocacao: "2025-04-23", dataDevolucao: "2025-05-23", devolvido: false, dataReal: null },
    { id: 3, livro: "O Pequeno Príncipe", locatario: "Arnaldo", cpf: "308349748141", dataLocacao: "2025-04-21", dataDevolucao: "2025-05-21", devolvido: false, dataReal: null },
    { id: 4, livro: "1984", locatario: "Ana", cpf: "30834974827", dataLocacao: "2025-04-23", dataDevolucao: "2025-05-23", devolvido: false, dataReal: null }
];
function renderTable(filtro = "") {
    const tabela = document.querySelector("#tabela-locacoes tbody");
    tabela.innerHTML = ""; // Limpa a tabela antes de renderizar

    locacoes
        .filter(loc => {
            const filtroTrim = filtro.trim(); // Só tira espaços

            // Se o filtro estiver vazio, mostra todos os registros
            if (filtroTrim === "") return true;

            // Se o filtro é um número, compara ID
            if (!isNaN(filtroTrim)) {
                return loc.id == filtroTrim;
            }

            // Senão, compara texto (livro, leitor ou cpf)
            const filtroLower = filtroTrim.toLowerCase();
            return (
                loc.livro.toLowerCase().includes(filtroLower) ||
                loc.locatario.toLowerCase().includes(filtroLower) ||
                loc.cpf.includes(filtroLower)
            );
        })
        .forEach(loc => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${loc.id}</td>
                <td>${loc.livro}</td>
                <td>${loc.locatario}</td>
                <td>${loc.cpf}</td>
                <td>${loc.dataLocacao}</td>
                <td>${loc.dataDevolucao}</td>
                <td>
                    ${loc.devolvido ? `Devolvido em ${loc.dataReal}` : `<button class="devolver" onclick="devolver(${loc.id})">Devolver</button>`}
                </td>
                <td><button class="excluir" onclick="excluir(${loc.id})">Excluir</button></td>
            `;

            tabela.appendChild(tr);
        });
}


function filtrar() {
    const input = document.getElementById("filtro").value;
    renderTable(input);
}

function abrirLivros() {
    alert("Lista de livros:\n\n" + livros.map(l => `${l.titulo} - ${l.autor}`).join("\n"));
}

function devolver(id) {
    const locacao = locacoes.find(l => l.id === id);
    if (locacao) {
        locacao.devolvido = true;
        locacao.dataReal = new Date().toISOString().split('T')[0];
        localStorage.setItem('locacoes', JSON.stringify(locacoes));
        renderTable();
    }
}

function excluir(id) {
    locacoes = locacoes.filter(l => l.id !== id);
    localStorage.setItem('locacoes', JSON.stringify(locacoes));
    renderTable();
}

// Inicia carregando a tabela
document.addEventListener("DOMContentLoaded", () => {
    renderTable();
});
