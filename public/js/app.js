import { fetchUsers } from './api/apiUsers.js'; // Importa função para buscar usuários da API
import { getTotalPages } from './api/pagesTotal.js'; // Importa função para calcular total de páginas
import { renderUsers, renderPagination } from './api/renderAllUsers.js'; // Importa funções para renderizar usuários e paginação

const limitPage = 10; // Quantidade de usuários por página
let currentPage = 1; // Página atual
let totalPages = 1; // Total de páginas

async function loadPage(page) { // Função para carregar uma página específica
    const offset = (page - 1) * limitPage; // Calcula o offset para buscar os usuários corretos
    try {
        const data = await fetchUsers(offset, limitPage); // Busca usuários da API
        // Adaptação para o formato da API atual
        const users = data.rows || []; // Extrai lista de usuários do resultado
        const total = data.count || users.length; // Extrai total de usuários
        totalPages = getTotalPages(total, limitPage); // Calcula total de páginas
        renderUsers(users); // Renderiza os usuários na tela
        renderPagination(page, totalPages, idPage); // Renderiza a paginação
        currentPage = page; // Atualiza página atual
    } catch (err) {
        alert('Erro ao carregar usuários: ' + err.message); // Exibe erro se falhar
    }
}

function idPage(page) { // Função chamada ao clicar em uma página
    if (page !== currentPage) { // Só carrega se for diferente da atual
        loadPage(page); // Carrega a página solicitada
    }
}

// Aguarda o carregamento completo do DOM antes de executar o código
document.addEventListener("DOMContentLoaded", async (event) => {
    /** CODAR */
    loadPage(1); // Carrega a primeira página ao iniciar
});