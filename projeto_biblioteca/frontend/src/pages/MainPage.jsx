// src/pages/MainPage.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';

function MainPage() {
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        // O App.jsx vai cuidar do redirecionamento
    };

    return (
        <div>
            <h1>Tela Principal do Sistema</h1>
            <p>Login realizado com sucesso!</p>
            {/* Aqui você adicionaria as listas de livros, etc. */}

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
}

export default MainPage;