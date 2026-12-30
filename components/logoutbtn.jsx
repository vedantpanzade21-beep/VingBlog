import React from 'react';
import { useDispatch } from 'react-redux';
import authservice from '../services/appwrite/authantication';
import { logOut } from '../slices/slices';

function Logoutbtn() {
    const dispatch = useDispatch();
    const [loading, setLoading] = React.useState(false);

    const logoutHandler = async () => {
        try {
            setLoading(true);

            await authservice.logOut();
            dispatch(logOut());

        } catch (error) {
            console.error('Logout Error:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            disabled={loading}
            onClick={logoutHandler}
            className="
                h-10 w-full rounded-xl
                border accent-border-30
                bg-gray-100 dark:accent-bg-70
                text-gray-700 dark:text-gray-100
                font-semibold text-sm
                shadow-sm
                hover:accent-bg-10 hover:accent-border
                dark:hover:accent-bg-80
                hover:shadow-md hover:scale-[1.02]
                active:scale-95
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-200 ease-in-out
                cursor-pointer
            "
        >
            {loading ? 'Logging out...' : 'Log Out'}
        </button>
    );
}

export default Logoutbtn;