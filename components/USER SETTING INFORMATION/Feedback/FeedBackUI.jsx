

import { useState } from "react";
import service from '../../../services/appwrite/databasesConfig'
import { useSelector } from "react-redux";
import SelectA from "../../SelectA";
import { LucideSmile, Star } from "lucide-react";
export default function FeedbackForm() {
    const [type, setType] = useState("General");
    const [rating, setRating] = useState(0);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const userId = useSelector((state) => state.auth?.userData?.$id)
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setSuccess(false);

            await service.createFeedBacks({
               userId : userId,
               description : message.trim(),
               rating : rating || null,
               type : type || "General"
            });

            setType("General");
            setRating(0);
            setMessage("");
            setSuccess(true);

        } catch (error) {
            console.error("Feedback submission failed:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}
            className="w-full max-w-lg mx-auto p-5 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">

            <div>
                <h2 className="text-xl font-bold dark:text-white">Share Feedback</h2>
                <p className="text-sm text-gray-500">
                    Help us improve VingBlog.
                </p>
            </div>

            <div>
                <label className="font-medium block mb-2 dark:text-white">
                    Feedback Type *
                </label>

                <SelectA
                options = {["General" , "Bug Report" , "Feature Suggestion"]}
                value = {type}
                onChange={(e) => setType(e.target.value)}
                required/>
            </div>

            <div>
                <label className="font-medium block mb-2 dark:text-white">
                    Rate Us
                </label>

                <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => setRating(
                                rating === star ? 0 : star
                            )}
                            className="text-3xl"
                        >
                            <span className={
                                star <= rating
                                    ? "text-amber-400"
                                    : "text-gray-400"
                            }>
                                <Star
                                size={23}
                                className="text-white"
                                fill= {star <= rating ? "currentColor" : null}
                                />
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="font-medium block mb-2 dark:text-white">
                    Message (Optional)
                </label>

                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share Problem or Suggesstion..."
                    rows={4}
                    className="w-full p-3 rounded-lg border dark:bg-gray-900 dark:text-white"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full p-3 rounded-lg bg-cyan-600 text-white font-semibold disabled:opacity-50"
            >
                {loading ? "Submitting..." : "Submit Feedback"}
            </button>

            {success && (
                <p className="text-green-600 text-sm">
                    {`Thanku For Your FeedBack ${<LucideSmile size={20} color="gold"/>} . Resolving soon `}
                </p>
            )}
        </form>
    );
}
