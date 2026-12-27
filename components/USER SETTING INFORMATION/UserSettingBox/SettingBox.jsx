
import { useSelector } from "react-redux";
import Logoutbtn from "../../logoutbtn";
import User from "../UserPofile/User";
import { Link } from "react-router-dom";
import { Edit2, Settings } from "lucide-react";

export default function SettingBox() {
    const userStatus = useSelector((state) => state.auth?.status);

    return (
        <div className="
            fixed right-2 top-16 z-50
            w-[min(20rem,calc(100vw-1rem))]
            max-h-[calc(100dvh-5rem)]
            overflow-y-auto
            sm:right-5 sm:top-20
            rounded-2xl
            border border-gray-200/80 dark:border-white/10
            bg-white dark:bg-[#17191e]
            p-3
            shadow-xl shadow-black/10 dark:shadow-black/30
            space-y-3
        ">

            {/* Header */}
            <div className="flex items-center gap-2 px-1">
                <Settings size={16} className="text-gray-500 dark:text-gray-400" />
                <span className="text-xs font-semibold tracking-wide text-gray-500 dark:text-gray-400">
                    ACCOUNT SETTINGS
                </span>
            </div>

            {/* User Profile */}
            <div className="
                rounded-xl
                bg-gray-50 dark:bg-white/4
                p-2
            ">
                <User />
            </div>

            {/* Edit Profile */}
            <Link
                to="/edit-profile"
                className="
                    flex h-10 w-full items-center justify-center gap-2
                    rounded-xl
                    border accent-border-30
                    bg-gray-100 dark:accent-bg-70
                    text-sm font-semibold
                    text-gray-800 dark:text-white
                    hover:accent-bg-10
                    dark:hover:accent-bg-80
                    hover:shadow-sm
                    active:scale-[0.97]
                    transition-all duration-200
                "
            >
                <Edit2 size={16} />
                Edit Profile
            </Link>

            {/* Logout */}
            {userStatus && (
                <div className="border-t border-gray-200 dark:border-white/10 pt-3">
                    <Logoutbtn />
                </div>
            )}

        </div>
    );
}
