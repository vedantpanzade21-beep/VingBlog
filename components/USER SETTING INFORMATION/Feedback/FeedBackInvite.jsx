
import { useEffect, useState } from "react";
import {  X } from "lucide-react";
import FeedbackForm from "./FeedBackUI";

export default function FeedbackInvite() {
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    useEffect(() => {
        const storageKey = "vingblog_feedback_seen";

        if (sessionStorage.getItem(storageKey)) return;

        const handleScroll = () => {
            const reachedBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 100;

            if (reachedBottom) {
                setIsVisible(true);
                sessionStorage.setItem(storageKey, "true");
                window.removeEventListener("scroll", handleScroll);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    if (!isVisible) return null;

    return (
        <>
            <div className="fixed bottom-5 right-5 z-50
                flex items-center gap-3 rounded-xl
                border border-gray-200 dark:border-gray-700
                bg-white dark:bg-gray-900 p-3 shadow-xl">

                <div>
                    <h3 className="font-semibold text-sm dark:text-white">
                        Enjoying VingBlog?
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-white">
                        Share your feedback.
                    </p>
                </div>

                <button
                    onClick={() => setIsOpen(true)}
                    className="rounded-lg bg-cyan-600 px-3 py-2
                    text-white text-sm"
                >
                    Feedback
                </button>

                <button
                    onClick={() => setIsVisible(false)}
                    aria-label="Dismiss feedback invitation"
                    className="text-gray-500 dark:text-white"
                >
                    <X size={18} />
                </button>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-[60]
                    flex items-center justify-center
                    bg-black/50 p-4">

                    <div className="relative w-full max-w-lg
                        rounded-2xl bg-white dark:bg-gray-900 p-5">

                        <button
                            onClick={() => {setIsOpen(false)}}
                            aria-label="Close feedback form"
                            className="absolute right-4 top-4"
                        >
                            <X size={20} />
                        </button>

                        <FeedbackForm />
                    </div>
                </div>
            )}
        </>
    );
}
