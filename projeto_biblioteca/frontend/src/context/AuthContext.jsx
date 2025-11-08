// src/context/AuthContext.jsx
import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

// URL da API Django
const API_URL = 'http://127.0.0.1:8000/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token')); // Pega token do localStorage se existir

    const login = async (username, password) => {
        try {
            const response = await axios.post(`${API_URL}/login/`, {
                username,
                password,
            });
            const { token } = response.data;
            setToken(token);
            localStorage.setItem('token', token); // Salva o token
            return true;
        } catch (error) {
            console.error('Falha no login:', error);
            return false;
        }
    };

    const logout = async () => {
        try {
            // Envia o token no header para o Django saber quem está deslogando
            await axios.post(`${API_URL}/logout/`, {}, {
                headers: { Authorization: `Token ${token}` }
            });
        } catch (error) {
            console.error('Erro no logout:', error);
        } finally {
            setToken(null);
            localStorage.removeItem('token'); // Remove o token
        }
    };

    // !!token converte a string do token (ou null) para um booleano
    const isAuthenticated = !!token;

    return (
        <AuthContext.Provider value={{ isAuthenticated, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

// Hook customizado para usar o contexto facilmente
export const useAuth = () => {
    return useContext(AuthContext);
};