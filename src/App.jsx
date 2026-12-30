import { useState, useEffect } from "react";
import authservice from '../services/appwrite/authantication';
import { useDispatch  , useSelector} from 'react-redux';
import { login, logOut } from '../slices/slices';
import { Header, Footer, Logo } from "../components/indexs";
import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import AdjustBox from "../components/Addjustmentbox/AdjustBox";
import SettingBox from "../components/USER SETTING INFORMATION/UserSettingBox/SettingBox";

export default function App() {

    const [loading, setLoading] = useState(true);
    const [click, setclick] = useState(false);
    const [userclick , setUserClick] = useState(false);
    const dispatch = useDispatch();
    const mode = useSelector((state) => state.theme?.thememode);
    const status = useSelector((state) => state.auth?.status)
    const colors = useSelector((state) => state.colors?.color)
     useEffect(() => {
            document.documentElement.classList.remove("light" , "dark");
            document.documentElement.classList.add(mode);
        } , [mode]);
        useEffect(() => {
            document.documentElement.style.setProperty('--accent-color' , colors)
           } , [colors]);
    useEffect(() => {

        const checkAuth = async () => {
            try {
                const userData = await authservice.getCurrentUser();

                if (userData) {
                    dispatch(login(userData));
                } else {
                    dispatch(logOut());
                }

            } catch (error) {
                console.error("Authentication error:", error);
                dispatch(logOut());

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, [dispatch]);

    if (loading) {
        return <div 
        className='flex flex-col justify-center items-center bg-gray-300 h-screen'  
        >
            <Logo
            className='text-gray-700'
            />
            <LoaderCircle
            size={24}
            className='text-blue-500 animate-spin '
            />
        </div>;
    }

    return (
        <div className="bg-white min-h-screen flex flex-col">
            <Header
            isOpen={click}
            onToggle={() => setclick(!click)}
            isCick={() => setUserClick(!userclick)}
            />
            {click && (
                <AdjustBox 
                isOpen={click}
                onToggle={() => setclick(!click)}
                />
            )}
            {userclick && status  && (
                <SettingBox
                onEdit={() => Navigate('/edit-profile')}
                />
            )}
            <main className="w-full min-w-0 flex-1">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}