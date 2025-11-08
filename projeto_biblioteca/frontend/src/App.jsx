import React from 'react';
import { Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Routes>
            {/* Rota de Login (Pública) */}
            <Route path="/login" element={<LoginPage />} />

            {/* Rota Principal (Protegida) */}
            <Route 
                path="/" 
                element={
                    <ProtectedRoute>
                        <MainPage />
                    </ProtectedRoute>
                } 
            />
        </Routes>
    );
}

export default App;