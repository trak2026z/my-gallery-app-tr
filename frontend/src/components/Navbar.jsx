import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ token, username, onLogout }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-lg mb-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex-shrink-0">
                            <h1 className="text-2xl font-bold text-blue-600">Galeria</h1>
                        </Link>
                    </div>
                    <div className="hidden md:flex space-x-4">
                        {!token ? (
                            <>
                                <Link to="/login" className="text-gray-700 hover:text-black px-3 py-2 rounded-full font-medium hover:bg-gray-100 transition">Logowanie</Link>
                                <Link to="/register" className="bg-red-600 text-white px-4 py-2 rounded-full font-medium hover:bg-red-700 transition">Rejestracja</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/home" className="text-gray-700 hover:text-black px-3 py-2 rounded-full font-medium hover:bg-gray-100 transition">Strona Główna</Link>
                                <Link to="/add-photo" className="text-gray-700 hover:text-black px-3 py-2 rounded-full font-medium hover:bg-gray-100 transition">Dodaj zdjęcie</Link>
                                {/* <span className="text-gray-500 px-3 py-2 flex items-center">Witaj, {username}!</span> */}
                                <button
                                    onClick={handleLogout}
                                    className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-full font-medium hover:bg-gray-100 transition"
                                >
                                    Wyloguj
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
