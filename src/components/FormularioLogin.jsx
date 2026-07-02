// src/components/Login.jsx
import React, { useState } from 'react';

/**
 * Componente FormularioLogin
 * Permite a un usuario iniciar sesión verificando sus credenciales.
 * Acepta tanto email como nombre de usuario en el campo de entrada.
 * 
 * @param {Function} onCambiarVista - Función para cambiar la vista (ej: ir a Registro)
 */
const Login = ({ onCambiarVista }) => {
    const [usuario, setUsuario] = useState('');
    const [contrasena, setContrasena] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(false);

    const manejarLogin = async (e) => {
        e.preventDefault();
        setMensaje('');
        setCargando(true);

        const credencial = usuario.trim();

        if (!credencial || !contrasena) {
            setMensaje('⚠️ Complete todos los campos');
            setCargando(false);
            return;
        }

        try {
            console.log('Buscando por:', credencial);
            
            const response = await fetch('http://localhost:3001/usuarios');
            
            if (response.ok) {
                const usuarios = await response.json();
                console.log('Usuarios en DB:', usuarios);
                
                // Buscar por email O por nombre de usuario
                const usuarioEncontrado = usuarios.find(
                    u => (u.email === credencial || u.usuario === credencial) && 
                         u.contrasena === contrasena
                );

                console.log('Usuario encontrado:', usuarioEncontrado);

                if (usuarioEncontrado) {
                    setMensaje('✅ Autenticación satisfactoria');
                } else {
                    setMensaje('❌ Error en la autenticación');
                }
            } else {
                setMensaje('❌ Error en la autenticación');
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
            <h2>Inicio de sesión</h2>
            <p className="subtitulo">Ingresa tu email o nombre de usuario</p>
            
            <form onSubmit={manejarLogin}>
                <div className="campo">
                    <label>Email o Usuario</label>
                    <input
                        type="text"
                        value={usuario}
                        onChange={(e) => setUsuario(e.target.value)}
                        required
                        placeholder="tucorreo@ejemplo.com o nombre_usuario"
                    />
                </div>

                <div className="campo">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        value={contrasena}
                        onChange={(e) => setContrasena(e.target.value)}
                        required
                        placeholder="Ingresa tu contraseña"
                    />
                </div>

                <button type="submit" disabled={cargando}>
                    {cargando ? 'Verificando...' : 'Ingresar'}
                </button>
            </form>

            {mensaje && (
                <p className={`mensaje ${mensaje.includes('✅') ? 'success' : 'error'}`}>
                    {mensaje}
                </p>
            )}

            <p className="link-registro">
                ¿No tienes cuenta?{' '}
                <span onClick={() => onCambiarVista('registro')}>
                    Regístrate aquí
                </span>
            </p>
        </section>
    );
};

export default Login;