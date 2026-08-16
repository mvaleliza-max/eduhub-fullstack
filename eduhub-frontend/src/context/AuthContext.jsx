import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Verificar si hay una sesión activa al cargar la aplicación
    useEffect(() => {
        const verificarSesion = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                setCargando(false);
                return;
            }

            try {
                const respuesta = await api.get('/auth/me');
                const datos = respuesta.data?.data || respuesta.data;
                setUsuario(datos.usuario || datos.user || datos);
            } catch (error) {
                console.error('Error al verificar sesión:', error);
                localStorage.removeItem('token');
                setUsuario(null);
            } finally {
                setCargando(false);
            }
        };

        verificarSesion();
    }, []);

    // Función de Login
    const login = async (email, password) => {
        const respuesta = await api.post('/auth/login', { email, password });

        // Búsqueda exhaustiva del token sin importar el anidamiento
        const token = respuesta.data.token || respuesta.data.data?.token;
        const usuarioObtenido = respuesta.data.usuario || respuesta.data.data?.usuario || respuesta.data.user || respuesta.data.data?.user;

        if (token) {
            localStorage.setItem('token', token);
            setUsuario(usuarioObtenido);
            return usuarioObtenido;
        } else {
            throw new Error('El backend no respondió con un token válido.');
        }
    };

    // Función de Registro
    const register = async (datosUsuario) => {
        const respuesta = await api.post('/auth/register', datosUsuario);

        const token = respuesta.data.token || respuesta.data.data?.token;
        const usuarioObtenido = respuesta.data.usuario || respuesta.data.data?.usuario || respuesta.data.user || respuesta.data.data?.user;

        if (token) {
            localStorage.setItem('token', token);
            setUsuario(usuarioObtenido);
            return usuarioObtenido;
        } else {
            throw new Error('El backend no respondió con un token válido.');
        }
    };

    // Función de Logout
    const logout = () => {
        localStorage.removeItem('token');
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, cargando, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);