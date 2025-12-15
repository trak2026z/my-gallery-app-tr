import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/photos');
                const data = await res.json();
                setPhotos(data);
            } catch (error) {
                console.error('Error fetching photos:', error);
            }
        };
        fetchPhotos();
    }, []);

    return (
        <div className="w-full max-w-[1600px] mx-auto p-4">
            {/* Pinterest Masonry Layout */}
            <div className="columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {photos.map((photo) => (
                    <div key={photo._id} className="break-inside-avoid mb-4 group relative">
                        <Link to={`/photo/${photo._id}`}>
                            <div className="relative overflow-hidden rounded-2xl">
                                <img
                                    src={`http://localhost:5000/${photo.imageUrl}`}
                                    alt={photo.title}
                                    className="w-full h-auto object-cover transform transition-transform duration-200 group-hover:scale-105"
                                    style={{ display: 'block' }}
                                />
                                {/* Hover Overlay */}
                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-2xl cursor-pointer">
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="bg-red-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-md hover:bg-red-700">
                                            Zapisz
                                        </button>
                                    </div>
                                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <button className="bg-white text-black p-2 rounded-full shadow-md hover:bg-gray-100">
                                            ↗
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </Link>

                        {/* Info below image (Pinterest style is often just title or user) */}
                        <div className="mt-2 px-1">
                            <Link to={`/photo/${photo._id}`}>
                                <h3 className="text-sm font-semibold text-gray-900 truncate hover:underline">{photo.title}</h3>
                            </Link>
                            <p className="text-xs text-gray-500 flex items-center mt-1">
                                {photo.user?.username || 'Nieznany'}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {photos.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-400 text-xl font-medium">Brak zdjęć. Bądź pierwszy!</p>
                </div>
            )}
        </div>
    );
};

export default Gallery;