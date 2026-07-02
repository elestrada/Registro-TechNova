// src/App.jsx
import React, { useState } from 'react';
import Registro from './components/Registro';
import FormularioLogin from './components/FormularioLogin';
import Inicio from './components/Inicio';
import './App.css';

function App() {
    const [vista, setVista] = useState('inicio');

    const cambiarVista = (nuevaVista) => {
        setVista(nuevaVista);
    };

    const handleRegistroExitoso = () => {
        cambiarVista('login');
    };

    return (
        <div className="app">
            <div className="logo">
                <h1>Tech<span>Nova</span></h1>
                <p>Tecnología que transforma</p>
            </div>

            <nav className="menu">
                <button 
                    className={vista === 'inicio' ? 'active' : ''} 
                    onClick={() => cambiarVista('inicio')}
                >
                    Inicio
                </button>
                <button 
                    className={vista === 'registro' ? 'active' : ''} 
                    onClick={() => cambiarVista('registro')}
                >
                    Registro
                </button>
                <button 
                    className={vista === 'login' ? 'active' : ''} 
                    onClick={() => cambiarVista('login')}
                >
                    Login
                </button>
            </nav>

            <main>
                {vista === 'inicio' && <Inicio />}
                {vista === 'registro' && (
                    <Registro 
                        onRegistroExitoso={handleRegistroExitoso} 
                        onCambiarVista={cambiarVista} 
                    />
                )}
                {vista === 'login' && (
                    <FormularioLogin onCambiarVista={cambiarVista} />
                )}
            </main>
        </div>
    );
}

export default App;