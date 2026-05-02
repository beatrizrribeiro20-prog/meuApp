// api.js

// pega lista de usuários
export const fetchUsers = async () => {
  try {
    const response = await fetch('https://randomuser.me/api/?results=20');

    if (!response.ok) {
      throw new Error('Erro ao buscar usuários');
    }

    const data = await response.json();
    return data.results;

  } catch (error) {
    throw error;
  }
};

// POST fake (login)
export const login = async (username, password) => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      throw new Error('Erro no login');
    }

    return true;

  } catch (error) {
    throw error;
  }
};