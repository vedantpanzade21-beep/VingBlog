
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { upadateUser } from "../../../slices/slices";
import service from "../../../services/appwrite/databasesConfig";
import { useNavigate } from "react-router-dom";
function EditProfile() {
    const  userData  = useSelector((state) => state.auth?.userData);
    const naviforce = useNavigate();
    const dispatch = useDispatch();

    const [name, setName] = useState(userData?.name || "");
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // Current avatar or selected image
    const avatar = preview || (
        userData?.avatarUrl
            ? service.getAvatar({ fileId: userData.avatarUrl })
            : "https://placehold.co/100x100"
    );

    // Image preview
    useEffect(() => {
        if (!file) {
            setPreview(null);
            return;
        }

        const url = URL.createObjectURL(file);
        setPreview(url);

        return () => URL.revokeObjectURL(url);
    }, [file]);
    const handleSave = async (E) => {
        E.preventDefault();
        if(!name.trim()) return;
        setLoading(true);
        try {
          const userRow = await service.getUser({
            userId: userData.$id,
          });
          if(!userRow) throw new Error("User Profile not found");
          const updatedUser = await service.updateUser({
            rowId: userRow.$id,
            name: name.trim(),
            avatarFile: file,
            oldFileId : userRow.avatarUrl
          })
         dispatch(upadateUser({
            ...userData,
            name: updatedUser.name,
            avatarUrl: updatedUser.avatarUrl
         })) 
         setFile(null)
         naviforce('/')
        } catch (error) {
            console.log("SavingEditProfile", error)
        } finally {
            setLoading(false)
        }
    }
  return (
    <div className="
        min-h-[calc(100vh-80px)]
        w-full
        flex items-start justify-center
        px-4 py-10 sm:px-6
        bg-gray-50 dark:bg-[#101216]
        transition-colors duration-300
    ">
        <form
            onSubmit={handleSave}
            className="
                w-full max-w-lg
                rounded-2xl
                border border-gray-200 dark:border-white/10
                bg-white dark:bg-[#17191e]
                shadow-lg shadow-black/5 dark:shadow-black/20
                overflow-hidden
            "
        >

            {/* Header */}
            <div className="
                px-6 py-5
                border-b border-gray-200 dark:border-white/10
            ">
                <h2 className="
                    text-lg sm:text-xl
                    font-bold tracking-tight
                    text-gray-900 dark:text-white
                ">
                    Edit Profile
                </h2>

                <p className="
                    mt-1 text-sm
                    text-gray-500 dark:text-gray-400
                ">
                    Manage your personal information.
                </p>
            </div>

            <div className="p-6 sm:p-7 space-y-6">

                {/* Avatar */}
                <div className="
                    flex items-center gap-4
                    rounded-xl
                    bg-gray-50 dark:bg-[#202228]
                    border border-gray-100 dark:border-white/5
                    p-4
                ">
                    <img
                        src={avatar}
                        alt="Profile avatar"
                        className="
                            w-16 h-16 sm:w-[72px] sm:h-[72px]
                            rounded-full object-cover
                            border-2 border-white dark:border-white/10
                            shadow-sm
                        "
                    />

                    <div className="flex-1 min-w-0">
                        <p className="
                            text-sm font-semibold
                            text-gray-900 dark:text-white
                        ">
                            Profile Picture
                        </p>

                        <p className="
                            text-xs mt-1
                            text-gray-500 dark:text-gray-400
                        ">
                            Choose an image for your profile.
                        </p>

                        <label className="
                            inline-flex mt-2
                            text-sm font-semibold
                            text-cyan-600 dark:text-cyan-400
                            hover:text-cyan-700 dark:hover:text-cyan-300
                            cursor-pointer transition
                        ">
                            Change Avatar

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                    setFile(e.target.files?.[0] || null)
                                }
                            />
                        </label>
                    </div>
                </div>

                {/* Username */}
                <div className="space-y-2">
                    <label className="
                        block text-sm font-semibold
                        text-gray-700 dark:text-gray-300
                    ">
                        Username
                    </label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your username"
                        className="
                            w-full h-11 px-4
                            rounded-xl outline-none
                            bg-gray-50 dark:bg-[#202228]
                            border border-gray-200 dark:border-white/10
                            text-sm text-gray-900 dark:text-white
                            placeholder:text-gray-400
                            focus:border-cyan-500
                            focus:ring-2 focus:ring-cyan-500/10
                            transition-all duration-200
                        "
                    />
                </div>

                {/* Email */}
                <div className="space-y-2">
                    <label className="
                        block text-sm font-semibold
                        text-gray-700 dark:text-gray-300
                    ">
                        Email Address
                    </label>

                    <input
                        type="email"
                        value={userData?.email || ""}
                        readOnly
                        className="
                            w-full h-11 px-4
                            rounded-xl outline-none
                            bg-gray-100 dark:bg-[#1d2026]
                            border border-gray-200 dark:border-white/10
                            text-sm text-gray-500 dark:text-gray-400
                            cursor-not-allowed
                        "
                    />

                    <p className="
                        text-xs text-gray-400 dark:text-gray-500
                    ">
                        Your email address cannot be changed here.
                    </p>
                </div>

            </div>

            {/* Footer */}
            <div className="
                flex items-center justify-end gap-3
                px-6 py-4 sm:px-7
                border-t border-gray-200 dark:border-white/10
                bg-gray-50/70 dark:bg-[#14161b]
            ">
                <button
                    type="button"
                    onClick={() => naviforce("/")}
                    className="
                        h-10 px-4 rounded-xl
                        text-sm font-semibold
                        text-gray-600 dark:text-gray-300
                        hover:bg-gray-200 dark:hover:bg-white/10
                        transition
                    "
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    disabled={loading || !name.trim()}
                    className="
                        h-10 px-5 rounded-xl
                        accent-bg-70 hover:accent-bg-90
                        text-white text-sm font-semibold
                        shadow-sm shadow-cyan-600/20
                        disabled:opacity-50 disabled:cursor-not-allowed
                        active:scale-[0.97]
                        transition-all duration-200s
                    "
                >
                    {loading ? "Saving..." : "Save Changes"}
                </button>
            </div>

        </form>
    </div>
);

}

export default EditProfile;
