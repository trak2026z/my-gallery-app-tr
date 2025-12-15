import { useState } from 'react';

const UploadForm = ({ token, onUploadSuccess }) => {
    const [title, setTitle] = useState('');
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file || !title) return;

        setLoading(true);
        setMessage(null);

        const formData = new FormData();
        formData.append('title', title);
        formData.append('image', file);

        try {
            const res = await fetch('http://localhost:5000/api/photos', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (!res.ok) {
                const errData = await res.json();
                throw new Error(errData.error || errData.message || 'Błąd przesyłania');
            }

            setMessage({ type: 'success', text: 'Zdjęcie dodane pomyślnie!' });
            setTitle('');
            setFile(null);
            // Reset file input value
            e.target.reset();

            if (onUploadSuccess) onUploadSuccess();
        } catch (err) {
            setMessage({ type: 'error', text: err.message });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto mb-8">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Dodaj nowe zdjęcie</h3>

            {message && (
                <div className={`p-3 mb-4 rounded text-sm ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Tytuł</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        placeholder="np. Wakacje 2024"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Zdjęcie</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files[0])}
                        className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
                >
                    {loading ? 'Przesyłanie...' : 'Dodaj zdjęcie'}
                </button>
            </form>
        </div>
    );
};

export default UploadForm;
