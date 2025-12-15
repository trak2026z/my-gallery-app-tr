import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';

const PhotoDetails = ({ token, userId, userRole }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [photo, setPhoto] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPhoto = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/photos/${id}`);
                if (!res.ok) throw new Error('Nie udało się pobrać zdjęcia');
                const data = await res.json();
                setPhoto(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchPhoto();
    }, [id]);

    const handleDelete = async () => {
        if (!window.confirm('Czy na pewno chcesz usunąć to zdjęcie?')) return;

        try {
            const res = await fetch(`http://localhost:5000/api/photos/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Błąd usuwania');
            }

            alert('Zdjęcie usunięte');
            navigate('/');
        } catch (err) {
            alert(err.message);
        }
    };

    if (loading) return <div className="text-center mt-10">Ładowanie...</div>;
    if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;
    if (!photo) return <div className="text-center mt-10">Zdjęcie nie istnieje</div>;

    const isOwner = token && (userRole === 'admin' || (photo.user && photo.user._id === userId));

    return (
        <div className="container mx-auto p-4 max-w-4xl">
            <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">&larr; Wróć do galerii</Link>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img
                    src={`http://localhost:5000/${photo.imageUrl}`}
                    alt={photo.title}
                    className="w-full h-auto max-h-[80vh] object-contain bg-black"
                />
                <div className="p-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-800 mb-2">{photo.title}</h2>
                            <p className="text-gray-600">Autor: <span className="font-semibold">{photo.user?.username || 'Nieznany'}</span></p>
                            <p className="text-gray-500 text-sm mt-1">Dodano: {new Date(photo.createdAt).toLocaleDateString()}</p>
                        </div>

                        {isOwner && (
                            <button
                                onClick={handleDelete}
                                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                            >
                                Usuń zdjęcie
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PhotoDetails;
