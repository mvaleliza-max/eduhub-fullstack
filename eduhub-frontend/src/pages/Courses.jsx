import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Courses() {
    const [cursos, setCursos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [mensajeInscripcion, setMensajeInscripcion] = useState('');

    useEffect(() => {
        const cargarCursos = async () => {
            try {
                const respuesta = await api.get('/cursos');
                const datos = respuesta.data?.data || respuesta.data;
                const listaCursos = Array.isArray(datos) ? datos : (datos.cursos || []);

                setCursos(listaCursos);
            } catch (err) {
                console.error('Error al cargar cursos:', err);
                setError(err.response?.data?.mensaje || 'Error al obtener la lista de cursos');
            } finally {
                setCargando(false);
            }
        };

        cargarCursos();
    }, []);
    const handleInscribirse = async (cursoId) => {
        setMensajeInscripcion('');
        setError('');

        try {
            // Se envía la petición a través del cliente api personalizado
            const respuesta = await api.post('/inscripciones', {
                cursoId: cursoId,
                curso_id: cursoId
            });

            setMensajeInscripcion(
                respuesta.data?.mensaje || '¡Inscripción realizada con éxito! 🎓'
            );
        } catch (err) {
            const msj = err.response?.data?.mensaje || 'Error al inscribirse en el curso';
            setError(msj);
        }

    };

    if (cargando) {
        return <div className="text-center py-10 text-gray-600">Cargando catálogo...</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Catálogo de Cursos</h1>

            {error && (
                <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">{error}</div>
            )}

            {mensajeInscripcion && (
                <div className="bg-blue-100 text-blue-800 p-4 rounded-lg mb-6">
                    {mensajeInscripcion}
                </div>
            )}

            {cursos.length === 0 && !error ? (
                <p className="text-gray-500">No hay cursos disponibles por el momento.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {cursos.map((curso) => (
                        <div
                            key={curso.id}
                            className="bg-white rounded-xl shadow-md p-6 border border-gray-100 flex flex-col justify-between"
                        >
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                    {curso.titulo}
                                </h2>
                                <p className="text-gray-600 text-sm mb-4">
                                    {curso.descripcion || 'Sin descripción disponible.'}
                                </p>
                            </div>

                            <div>
                                <button
                                    onClick={() => handleInscribirse(curso.id)}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition duration-150"
                                >
                                    Inscribirse
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}