import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Navbar() {
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center space-x-8">
                        <Link to="/" className="text-xl font-bold text-blue-600">
                            EduHub 🎓
                        </Link>
                        <Link to="/" className="text-gray-700 hover:text-blue-600 font-medium">
                            Cursos
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        {usuario && (
                            <>
                                <div className="text-right">
                                    <p className="text-sm font-semibold text-gray-800">{usuario.nombre}</p>
                                    <span className="text-xs bg-blue-100 text-blue-800 font-medium px-2 py-0.5 rounded capitalize">
                    {usuario.rol}
                  </span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="bg-red-50 text-red-600 hover:bg-red-100 px-3 py-1.5 rounded-lg text-sm font-medium transition duration-150"
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}