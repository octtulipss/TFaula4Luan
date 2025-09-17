export async function fetchUsers(offset, limit) { // Função assíncrona para buscar usuários
    const response = await fetch(`/api/users?offset=${offset}&limit=${limit}`); // Faz requisição GET para a API com offset e limit
    if (!response.ok) { // Se a resposta não for OK
        throw new Error('Erro ao buscar usuários'); // Lança erro
    }
    return await response.json(); // Retorna os dados em formato JSON
}