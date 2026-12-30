import { useSelector } from 'react-redux';
import  isOwner  from '../../services/Authorization';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function OwnerButton() {

    const userData = useSelector(
        (state) => state.auth?.userData
    );
    if (!isOwner(userData)) {
        return null;
    }

    return (
        <Link
            to="/owner"
            className="flex items-center gap-2 px-4 py-2 rounded-lg
            accent-bg-70 text-white hover:accent-bg-90"
        >
            <ShieldCheck size={18} />
            OwDash
        </Link>
    );
}