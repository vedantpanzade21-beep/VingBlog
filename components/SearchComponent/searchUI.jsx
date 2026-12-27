
import React, { useEffect } from 'react';
import {
    setSearchQuery,
    clearSearchQuery,
    setisSearching
} from '../../slices/SearchSlice';

import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SearchUI() {
    const [isSuggestion, setisSuggestion] = React.useState(false);
    const [suggestedpost, setsuggestedpost] = React.useState([]);

    const QueryS = useSelector((state) => state.search?.searchQuery);
    const allposts = useSelector((state) => state.search?.allposts);

    const dispatch = useDispatch();

    useEffect(() => {
        const query = QueryS.trim().toLowerCase();

        if (!query) {
            setsuggestedpost([]);
            return;
        }

        const suggestedpost = allposts.filter((post) => {
            return post.title.trim().toLowerCase().includes(query);
        });

        setsuggestedpost(suggestedpost);

    }, [allposts, QueryS]);

    const handleInputChange = (value) => {
        setisSuggestion(true);

        if (!value.trim()) {
            dispatch(clearSearchQuery());
            setisSuggestion(false);
        }

        dispatch(setSearchQuery(value));
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && QueryS.trim()) {
            dispatch(setisSearching(true));
            setisSuggestion(false);
        }
    };

    return (
        <div className="
            relative
            w-full min-w-0
            h-12 sm:h-14
            flex items-center
        ">

            {/* Search Input */}
            <input
                id="input1234"
                placeholder="Search Your Idea..."
                className="
                    w-full h-full
                    min-w-0
                    pl-4 pr-12
                    text-sm sm:text-base lg:text-lg
                    font-medium
                    rounded-xl sm:rounded-2xl
                    text-gray-900 dark:text-white
                    bg-gray-100 dark:bg-zinc-900
                    border border-gray-300 dark:border-zinc-700
                    placeholder:text-gray-500 dark:placeholder:text-gray-400
                    outline-none
                    focus:border-emerald-600
                    focus:ring-2 focus:ring-emerald-500/20
                    transition-all duration-200
                "
                value={QueryS}
                onChange={(e) => handleInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
            />

            {/* Clear Button */}
            {QueryS && (
                <button
                    type="button"
                    onClick={() => {
                        dispatch(clearSearchQuery());
                        setisSuggestion(false);
                    }}
                    className="
                        absolute right-3
                        top-1/2 -translate-y-1/2
                        p-1.5
                        rounded-lg
                        text-gray-500 dark:text-gray-400
                        hover:text-red-500
                        hover:bg-gray-200 dark:hover:bg-zinc-800
                        transition-colors
                    "
                >
                    <X size={19} />
                </button>
            )}

            {/* Suggested Posts */}
            {isSuggestion && suggestedpost.length > 0 && (
                <div className="
                    absolute
                    top-full left-0
                    mt-2
                    w-full
                    z-50
                    overflow-hidden
                    rounded-xl sm:rounded-2xl
                    bg-white dark:bg-zinc-900
                    border border-gray-200 dark:border-zinc-700
                    shadow-xl
                ">

                    {/* Dropdown Header */}
                    <div className="
                        px-4 sm:px-5 py-3
                        flex items-center justify-between
                        border-b border-gray-200 dark:border-zinc-700
                    ">
                        <span className="
                            text-[11px] sm:text-xs
                            font-bold uppercase tracking-wider
                            text-gray-500 dark:text-gray-400
                        ">
                            Suggested Posts
                        </span>

                        <span className="
                            text-xs font-medium
                            text-gray-400
                        ">
                            {suggestedpost.length} results
                        </span>
                    </div>

                    {/* Suggestions */}
                    <ul className="
                        max-h-64 sm:max-h-80
                        overflow-y-auto
                        p-2
                    ">
                        {suggestedpost.slice(0, 5).map((post) => (
                            <li key={post.$id}>
                                <div className="
                                    flex items-center
                                    gap-2 sm:gap-3
                                    p-2.5 sm:p-3
                                    rounded-xl
                                    hover:bg-gray-100
                                    dark:hover:bg-zinc-800
                                    transition-colors duration-200
                                ">

                                    <Link
                                        to={`/post/${post.$id}`}
                                        onClick={() => setisSuggestion(false)}
                                        className="flex-1 min-w-0"
                                    >
                                        <h3 className="
                                            text-sm sm:text-base
                                            font-semibold
                                            text-gray-800 dark:text-gray-100
                                            truncate
                                        ">
                                            {post.title}
                                        </h3>

                                        <p className="
                                            text-xs
                                            text-gray-500 dark:text-gray-400
                                            mt-1
                                        ">
                                            Read article →
                                        </p>
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setsuggestedpost((prev) =>
                                                prev.filter(
                                                    (item) => item.$id !== post.$id
                                                )
                                            );
                                        }}
                                        className="
                                            shrink-0
                                            p-2 rounded-lg
                                            text-gray-400
                                            hover:text-red-500
                                            hover:bg-red-50
                                            dark:hover:bg-red-500/10
                                            transition-colors
                                        "
                                    >
                                        <X size={17} />
                                    </button>

                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

        </div>
    );
}
