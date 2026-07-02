// src/components/Registro.jsx
import React, { useState } from 'react';

const Registro = ({ onRegistroExitoso, onCambiarVista }) => {
    const [formData, setFormData] = useState({
        nombre: '',
        email: '',
        usuario: '',
        contrasena: '',
        confirmarContrasena: ''
    });
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMensaje('');
        setCargando(true);

        if (formData.contrasena !== formData.confirmarContrasena) {
            setMensaje('❌ Las contraseñas no coinciden');
            setCargando(false);
            return;
        }

        const { confirmarContrasena, ...usuarioData } = formData;

        try {
            console.log('Enviando datos al servidor:', usuarioData);

            const response = await fetch('http://localhost:3001/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(usuarioData)
            });

            console.log('Estado de la respuesta:', response.status);

            if (response.ok) {
                const data = await response.json();
                console.log('Usuario guardado:', data);
                setMensaje('✅ Usuario registrado correctamente');
                setFormData({
                    nombre: '',
                    email: '',
                    usuario: '',
                    contrasena: '',
                    confirmarContrasena: ''
                });
                if (onRegistroExitoso) {
                    onRegistroExitoso();
                }
            } else {
                const error = await response.text();
                console.error('Error del servidor:', error);
                setMensaje('❌ Error al registrar usuario');
            }
        } catch (error) {
            console.error('Error de conexión:', error);
            setMensaje('❌ Error de conexión con el servidor');
        } finally {
            setCargando(false);
        }
    };

    return (
        <section className="formulario">
            <h2>Registro de Usuario</h2>
            <p className="subtitulo">Crea tu cuenta en TechNova</p>
            <form onSubmit={handleSubmit}>
                <div className="campo">
                    <label>Nombre y Apellidos</label>
                    <input
                        type="text"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                        placeholder="Ingresa tu nombre completo"
                    />
                </div>
                <div className="campo">
                    <label>Correo Electrónico</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="tucorreo@ejemplo.com"
                    />
                </div>
                <div className="campo">
                    <label>Usuario</label>
                    <input
                        type="text"
                        name="usuario"
                        value={formData.usuario}
                        onChange={handleChange}
                        required
                        placeholder="Elige un nombre de usuario"
                    />
                </div>
                <div className="campo">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        name="contrasena"
                        value={formData.contrasena}
                        onChange={handleChange}
                        required
                        placeholder="Mínimo 6 caracteres"
                    />
                </div>
                <div className="campo">
                    <label>Confirmar Contraseña</label>
                    <input
                        type="password"
                        name="confirmarContrasena"
                        value={formData.confirmarContrasena}
                        onChange={handleChange}
                        required
                        placeholder="Repite tu contraseña"
                    />
                </div>
                <button type="submit" disabled={cargando}>
                    {cargando ? 'Registrando...' : 'Registrarse'}
                </button>
            </form>
            {mensaje && <p className={`mensaje ${mensaje.includes('✅') ? 'success' : 'error'}`}>{mensaje}</p>}
            <p className="link-registro">
                ¿Ya tienes cuenta? <span onClick={() => onCambiarVista('login')}>Inicia sesión aquí</span>
            </p>
        </section>
    );
};

export default Registro;