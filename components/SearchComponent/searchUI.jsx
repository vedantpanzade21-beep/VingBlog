
import{ useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Fuse from "fuse.js";
import { X, Search } from "lucide-react";

import {
    setSearchQuery,
    clearSearchQuery,
    setisSearching
} from "../../slices/SearchSlice";

export default function SearchUI() {
    const dispatch = useDispatch();

    // Redux state
    const QueryS = useSelector(
        (state) => state.search?.searchQuery || ""
    );

    const allposts = useSelector(
        (state) => state.search?.allposts || []
    );

    // Local UI state
    const [isSuggestion, setIsSuggestion] = useState(false);
    const [debounceQ, setDebounceQ] = useState(QueryS);
    const [dismissedPostIds, setDismissedPostIds] = useState([]);

    // Fuse.js configuration
    const fuseSearch = useMemo(() => {
        return new Fuse(
            Array.isArray(allposts) ? allposts : [],
            {
                keys: [
                    { name: "title", weight: 0.7 },
                    { name: "category", weight: 0.2 },
                    { name: "username", weight: 0.1 }
                ],
                threshold: 0.35,
                ignoreLocation: true,
                minMatchCharLength: 2
            }
        );
    }, [allposts]);

    // Debounce search query
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceQ(QueryS);
        }, 350);

        return () => clearTimeout(timer);
    }, [QueryS]);

    // Reset dismissed suggestions when query changes
    useEffect(() => {
        setDismissedPostIds([]);
    }, [QueryS]);

    // Calculate suggestions
    const suggestedPost = useMemo(() => {
        const query = debounceQ.trim();

        if (query.length < 2) return [];

        return fuseSearch
            .search(query)
            .filter(
                (result) =>
                    !dismissedPostIds.includes(result.item.$id)
            )
            .slice(0, 5)
            .map((result) => result.item);
    }, [fuseSearch, debounceQ, dismissedPostIds]);

    // Handle input
    const handleInputChange = (value) => {
        dispatch(setSearchQuery(value));

        if (!value.trim()) {
            setIsSuggestion(false);
            return;
        }

        setIsSuggestion(true);
    };

    // Clear search
    const handleClearSearch = () => {
        dispatch(clearSearchQuery());
        setIsSuggestion(false);
        setDismissedPostIds([]);
    };

    // Search on Enter
    const handleKeyDown = (e) => {
        if (e.key === "Enter" && QueryS.trim()) {
            dispatch(setisSearching(true));
            setIsSuggestion(false);
        }

        if (e.key === "Escape") {
            setIsSuggestion(false);
        }
    };

    // Dismiss one suggestion
    const handleDismissSuggestion = (postId) => {
        setDismissedPostIds((prev) =>
            prev.includes(postId)
                ? prev
                : [...prev, postId]
        );
    };

    // Avoid showing suggestions for an outdated debounced query
    const isQuerySettled = QueryS.trim() === debounceQ.trim();

    return (
        <div className="relative w-full min-w-0 h-12 sm:h-14 flex items-center">

            {/* Search input */}
            <div className="relative flex items-center w-full h-full">

                <Search
                    size={19}
                    className="absolute left-4 text-gray-500 pointer-events-none"
                />

                <input
                    id="input1234"
                    type="text"
                    placeholder="Search Curious Post..."
                    value={QueryS}
                    onChange={(e) =>
                        handleInputChange(e.target.value)
                    }
                    onKeyDown={handleKeyDown}
                    onFocus={() => {
                        if (QueryS.trim().length >= 2) {
                            setIsSuggestion(true);
                        }
                    }}
                    className="w-full h-full text-gray-800 dark:text-gray-100 pl-11 pr-12 rounded-xl outline-none"
                    autoComplete="off"
                    aria-label="Search posts"
                    aria-expanded={
                        isSuggestion &&
                        isQuerySettled &&
                        suggestedPost.length > 0
                    }
                />

                {/* Clear button */}
                {QueryS && (
                    <button
                        type="button"
                        onClick={handleClearSearch}
                        className="absolute right-3 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 dark:text-white transition"
                        aria-label="Clear search"
                    >
                        <X size={19} />
                    </button>
                )}
            </div>

            {/* Suggestions */}
            {isSuggestion &&
                isQuerySettled &&
                suggestedPost.length > 0 && (
                    <div className="
                        absolute top-full left-0 right-0 z-50
                        mt-2 overflow-hidden
                        rounded-xl border border-gray-200
                        dark:border-gray-700
                        bg-white dark:bg-gray-900
                        shadow-xl
                    ">

                        {/* Header */}
                        <div className="
                            px-4 py-3
                            border-b border-gray-200
                            dark:border-gray-700
                            flex items-center justify-between
                        ">
                            <p className="text-sm font-semibold text-gray-600 dark:text-gray-200 ">
                                Suggested Posts
                            </p>

                            <span className="text-xs text-gray-500 dark:text-gray-200">
                                {suggestedPost.length} results
                            </span>
                        </div>

                        {/* Results */}
                        <ul>
                            {suggestedPost.map((post) => (
                                <li
                                    key={post.$id}
                                    className="
                                        flex items-center justify-between
                                        gap-3 px-4 py-3
                                        border-b last:border-b-0
                                        border-gray-100 dark:border-gray-800
                                        hover:bg-gray-50 dark:hover:bg-gray-800
                                        transition
                                    "
                                >
                                    <Link
                                        to={`/post/${post.$id}`}
                                        onClick={() =>
                                            setIsSuggestion(false)
                                        }
                                        className="flex-1 min-w-0"
                                    >
                                        <h3 className="
                                            text-sm font-medium
                                            truncate text-gray-800 dark:text-white
                                        ">
                                            {post.title}
                                        </h3>

                                        <p className="
                                            text-xs text-gray-500 dark:text-gray-300 mt-1
                                        ">
                                            {post.category || "Article"}
                                        </p>
                                    </Link>

                                    {/* Dismiss suggestion */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDismissSuggestion(post.$id)
                                        }
                                        className="
                                            shrink-0 p-2 rounded-full
                                            text-gray-500
                                            hover:text-red-500
                                            hover:bg-gray-200
                                            dark:hover:bg-gray-700
                                            transition
                                        "
                                        aria-label={`Dismiss ${post.title}`}
                                    >
                                        <X size={17} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

            {/* No results */}
            {isSuggestion &&
                isQuerySettled &&
                QueryS.trim().length >= 2 &&
                suggestedPost.length === 0 && (
                    <div className="
                        absolute top-full left-0 right-0 z-50
                        mt-2 p-4 rounded-xl
                        border border-gray-200 dark:border-gray-700
                        bg-white dark:bg-gray-900 shadow-xl
                    ">
                        <p className="text-sm text-gray-500 dark:text-gray-200 text-center">
                            No matching posts found.
                        </p>
                    </div>
                )}
        </div>
    );
}
