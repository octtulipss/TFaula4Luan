// Funções para renderizar usuários e paginação
export function renderUsers(users) { // Exporta função para renderizar usuários
  const usersContainer = document.getElementById('users'); // Seleciona o container de usuários no DOM
  usersContainer.innerHTML = ''; // Limpa o conteúdo anterior do container
  let selectedUserId = null; // Variável para armazenar o ID do usuário selecionado
  console.log('Usuários recebidos:', users); // Exibe os usuários recebidos no console
  if (!users || users.length === 0) { // Se não houver usuários
    usersContainer.textContent = 'Nenhum usuário encontrado.'; // Exibe mensagem de nenhum usuário
    return; // Sai da função
  }
  const ul = document.createElement('ul'); // Cria elemento de lista não ordenada
  ul.className = 'list-group'; // Adiciona classe de estilo Bootstrap
  users.forEach(user => { // Para cada usuário recebido
    const li = document.createElement('li'); // Cria elemento de item de lista
    li.className = 'list-group-item d-flex justify-content-between align-items-center'; // Adiciona classes de estilo
    li.textContent = `${user.name} (${user.email})`; // Define texto do item como nome e email do usuário
    li.style.cursor = 'pointer'; // Altera cursor para indicar que é clicável
    li.onclick = () => { // Adiciona evento de clique ao item
      // Remove seleção anterior
      Array.from(ul.children).forEach(child => child.classList.remove('active')); // Remove classe 'active' de todos os itens
      li.classList.add('active'); // Adiciona classe 'active' ao item clicado
      selectedUserId = user.id; // Armazena o ID do usuário selecionado
      // Mostra botão de excluir
      deleteBtn.style.display = 'inline-block'; // Exibe o botão de excluir
    };
    ul.appendChild(li); // Adiciona o item à lista
  });
  usersContainer.appendChild(ul); // Adiciona a lista ao container de usuários
  // Botão de excluir
  let deleteBtn = document.getElementById('delete-user-btn'); // Tenta selecionar botão de excluir existente
  if (!deleteBtn) { // Se não existir
    deleteBtn = document.createElement('button'); // Cria novo botão
    deleteBtn.id = 'delete-user-btn'; // Define ID do botão
    deleteBtn.className = 'btn btn-danger mt-2'; // Adiciona classes de estilo Bootstrap
    deleteBtn.textContent = 'Excluir Usuário'; // Define texto do botão
    deleteBtn.style.display = 'none'; // Inicialmente oculta o botão
    usersContainer.appendChild(deleteBtn); // Adiciona botão ao container
  }
  deleteBtn.onclick = () => { // Adiciona evento de clique ao botão de excluir
    if (selectedUserId) { // Se houver usuário selecionado
      const event = new CustomEvent('deleteUser', { detail: selectedUserId }); // Cria evento customizado com o ID do usuário
      window.dispatchEvent(event); // Dispara o evento na janela
    }
  };
}

export function renderPagination(currentPage, totalPages, onPageClick) { // Exporta função para renderizar paginação
  const paginationContainer = document.getElementById('pagination'); // Seleciona o container de paginação no DOM
  paginationContainer.innerHTML = ''; // Limpa o conteúdo anterior do container
  for (let i = 1; i <= totalPages; i++) { // Para cada página
    const link = document.createElement('a'); // Cria elemento de link
    link.href = '#'; // Define href para não navegar
    link.textContent = i; // Define texto do link como número da página
    link.style.margin = '0 5px'; // Adiciona margem entre os links
    if (i === currentPage) { // Se for a página atual
      link.style.fontWeight = 'bold'; // Destaca o link em negrito
      link.style.textDecoration = 'underline'; // Destaca o link com sublinhado
    }
    link.addEventListener('click', (e) => { // Adiciona evento de clique ao link
      e.preventDefault(); // Impede navegação padrão
      onPageClick(i); // Chama função para mudar de página
    });
    paginationContainer.appendChild(link); // Adiciona o link ao container de paginação
  }
}