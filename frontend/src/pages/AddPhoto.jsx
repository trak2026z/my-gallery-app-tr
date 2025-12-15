import { useNavigate } from 'react-router-dom';
import UploadForm from '../components/UploadForm';

const AddPhoto = ({ token }) => {
    const navigate = useNavigate();

    const handleUploadSuccess = () => {
        // Redirect to home after successful upload
        navigate('/');
    };

    return (
        <div className="flex justify-center mt-10 px-4">
            <div className="w-full max-w-2xl bg-white p-8 rounded-3xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Utwórz Pina</h2>
                <UploadForm token={token} onUploadSuccess={handleUploadSuccess} />
            </div>
        </div>
    );
};

export default AddPhoto;
