import { useState } from 'react';

const Auth = ({ setToken }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
        const url = `http://localhost:5000${endpoint}`;

        try {
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            if (isLogin) {
                setToken(data.token, data.username);
            } else {
                // After register, switch to login or auto-login? 
                // Let's just switch to login view and prefill, or just auto-login if backend returned token (it usually converts to user created message)
                // Backend: res.status(201).json({ message: 'Użytkownik utworzony' }); -> No token returned on register.
                setIsLogin(true);
                alert('Rejestracja udana! Możesz się teraz zalogować.');
            }
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-sm mx-auto mb-8">
            <h2 className="text-2xl font-bold mb-4 text-center">{isLogin ? 'Logowanie' : 'Rejestracja'}</h2>
            {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Nazwa użytkownika</label>
                    <input
                        type="text"
                        className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Hasło</label>
                    <input
                        type="password"
                        className="mt-1 block w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button
                    type="submit"
                    className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    {isLogin ? 'Zaloguj się' : 'Zarejestruj się'}
                </button>
            </form>

            <div className="mt-4 text-center">
                <button
                    className="text-sm text-blue-600 hover:text-blue-500"
                    onClick={() => { setIsLogin(!isLogin); setError(null); }}
                >
                    {isLogin ? 'Nie masz konta? Zarejestruj się' : 'Masz już konto? Zaloguj się'}
                </button>
            </div>
        </div>
    );
};

export default Auth;
