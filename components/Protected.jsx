
import { useEffect, useState } from 'react';
import { LoaderCircle, ShieldCheck } from 'lucide-react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import isOwner from '../services/Authorization'
export default function Protected({ children, authenticated = true  , ownerOnly = false}) {

    const naviforce = useNavigate();

    const [loading, setloading] = useState(true);

    const {userData , status} = useSelector(
        (state) => state.auth
    );

    useEffect(() => {

        if (authenticated && !status) {
            naviforce('/signin', {  replace : true});
        }
        else if (!authenticated && status) {
            naviforce('/', { replace: true });
        }
        else if(status && ownerOnly && !isOwner(userData)){
            naviforce('/owner' , {replace : true})
        }
        else {
            setloading(false);
        }

    }, [status, naviforce, userData , authenticated , ownerOnly]);

    if (loading) {
        return (
            <div className="
                min-h-screen w-full
                flex items-center justify-center
                bg-white
                dark:bg-zinc-900
                relative overflow-hidden
            ">
                <div className="
                    absolute w-64 h-64
                    bg-green-700
                    dark:bg-white
                    rounded-full blur-[50px]
                "/>
                <div className="
                    relative z-10
                    flex flex-col items-center
                    gap-5
                    p-10
                    rounded-3xl
                    bg-white
                    dark:bg-gray-900
                    border border-zinc-900
                    dark:border-zinc-200
                    shadow-2xl
                ">
                    <div className="
                        w-16 h-16
                        flex items-center justify-center
                        rounded-2xl
                        bg-green-500/10
                        dark:bg-zinc-200
                        border border-green-500/20
                    ">
                        <ShieldCheck
                            size={30}
                            className="text-green-500 dark:text-green-600"
                        />
                    </div>

                    {/* Spinner */}

                    <LoaderCircle
                        size={32}
                        className="
                            text-green-500
                            dark:text-green-700
                            animate-spin
                        "
                    />

                    {/* Text */}

                    <div className="text-center space-y-2">

                        <h2 className="
                            dark:text-white
                        text-black
                            text-lg font-semibold
                        ">
                            Verifying Access
                        </h2>

                        <p className="
                            text-zinc-500
                            dark:text-zinc-200
                            text-sm
                        ">
                            Please wait while we check your session...
                        </p>

                    </div>

                </div>

            </div>
        );
    }

    return <>{children}</>;
}
