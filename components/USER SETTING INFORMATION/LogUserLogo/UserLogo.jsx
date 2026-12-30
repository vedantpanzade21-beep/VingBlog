
export default function UserButton ({
    username = "user",
    avatorUrl = "",
    onClick
}){
    return (
        <button
            onClick={onClick}
            type="button"
            aria-label="User profile"
            title={username}
            className="
                group flex h-10 w-10 shrink-0
                items-center justify-center
                overflow-hidden rounded-full
                cursor-pointer
                border-2 accent-border-90
                accent-bg-50 accent-text-80

                transition-all duration-200 ease-in-out

                hover:accent-border-90
                hover:accent-bg-50
                hover:scale-105

                active:scale-95
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-offset-2
            "
        >
            {avatorUrl ? (
                <img
                    src={avatorUrl}
                    alt={username}
                    className="
                        h-full w-full
                        rounded-full object-cover
                    "
                />
            ) : (
                <span className="
                    select-none
                    accent-text-90
                    text-lg font-semibold
                    uppercase
                ">
                    {username?.charAt(0) || "U"}
                </span>
            )}
        </button>
    );
};