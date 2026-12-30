
import { useSelector } from "react-redux";
import service from "../../../services/appwrite/databasesConfig";

export default function User() {
    const  userData  = useSelector((state) => state.auth?.userData);

    const avatar = userData?.avatarUrl
        ? service.getAvatar({ fileId: userData?.avatarUrl })
        : "https://placehold.co/120x120";

    return (
        <div className="flex w-full min-w-0 flex-col rounded-lg border border-gray-500 bg-gray-200 p-4 dark:bg-gray-800">

            <div className="flex flex-col items-center justify-center gap-3">

                <img
                    src={avatar}
                    alt="Avatar"
                    className="h-16 w-16 sm:h-20 sm:w-20 rounded-full object-cover border-2 border-gray-200 dark:border-white/10"
                />

                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {userData?.name || "Not available"}
                </h2>

                <p className="text-sm text-gray-700 dark:text-gray-300 break-all text-center">
                    {userData?.email || "Not available"}
                </p>

            </div>
        </div>
    );
}
