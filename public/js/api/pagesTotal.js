export function getTotalPages(totalItems, pageSize) { // Função para calcular total de páginas
    return Math.ceil(totalItems / pageSize); // Divide total de itens pelo tamanho da página e arredonda para cima
}