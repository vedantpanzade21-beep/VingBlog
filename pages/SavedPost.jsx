import  { useEffect, useState } from "react";
import { Bookmark, BookOpen } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import service from "../services/appwrite/databasesConfig";
import { setBookMark } from "../slices/bookMarkSlice";
import PostCard from "../components/PostCard";

export default function SavedPost() {
    const dispatch = useDispatch();

    const userId = useSelector(
        (state) => state.auth?.userData?.$id
    );

    const [savedPosts, setSavedPosts] = useState([]);
    const [loading, setLoading] = useState(true);

   useEffect(() => {
    if (!userId) {
        setSavedPosts([]);
        setLoading(false);
        return;
    }

    const fetchPosts = async () => {
        try {
            setLoading(true);

            const data = await service.getUserBookMarks(userId);

            const bookmarks = data.rows || [];

            dispatch(setBookMark(bookmarks));

            if (bookmarks.length === 0) {
                setSavedPosts([]);
                return;
            }

            const posts = await Promise.all(
                bookmarks.map(async (bookmark) => {
                    try {
                        return await service.getPost({rowId : bookmark.postId});
                    } catch (error) {
                        if (Number(error.code) === 404) {
                            console.warn(
                                "Bookmarked post no longer exists:",
                                bookmark.postId
                            );
                            return null;
                        }

                        throw error;
                    }
                })
            );

            setSavedPosts(posts.filter(Boolean));

        } catch (error) {
            console.error("Error from fetchPosts:", error);
        } finally {
            setLoading(false);
        }
    };

    fetchPosts();

}, [dispatch, userId]);
    
    return (
        <div className="min-h-screen bg-gray-50 px-4 py-10 dark:bg-gray-950">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-8 flex items-center gap-3 sm:mb-10 sm:gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                        <Bookmark size={25} fill="currentColor" />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
                            Saved Posts
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Your collection of saved posts.
                        </p>
                    </div>
                </div>

                {/* Loading */}
                {loading && (
                    <p className="py-20 text-center text-gray-500">
                        Loading saved posts...
                    </p>
                )}

                {/* Empty State */}
                {!loading && savedPosts.length === 0 && (
                    <div className="flex min-h-100 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-6 text-center dark:border-gray-800 dark:bg-gray-900">

                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500">
                            <BookOpen size={36} />
                        </div>

                        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                            No saved posts yet
                        </h2>

                        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
                            Posts you bookmark will appear here.
                            Start exploring and build your personal reading collection.
                        </p>
                    </div>
                )}

                {/* Saved Posts */}
                {!loading && savedPosts.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                        {savedPosts.map((post) => (
                            <PostCard
                                key={post.$id}
                                post={post}
                            />
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}