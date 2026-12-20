import React, { useEffect } from 'react';
import {setSearchQuery , clearSearchQuery , setisSearching} from '../../slices/SearchSlice'
import { useDispatch, useSelector } from 'react-redux';
import { X } from 'lucide-react';
import { Link } from 'react-router-dom';
export default function SearchUI(){
    const [isSuggestion, setisSuggestion] = React.useState(false);
    const [suggestedpost , setsuggestedpost] = React.useState([]);
    const QueryS = useSelector((state) => state.search?.searchQuery)
    const dispatch = useDispatch();
    const allposts = useSelector((state) => state.search?.allposts);
    useEffect(() => {
        const query = QueryS.trim().toLowerCase();
        if(!query) {
            setsuggestedpost([]);
            return;
        }
        const suggestedpost  = allposts.filter((post) => {
           return post.title.trim().includes(query);
        });
        setsuggestedpost(suggestedpost)
    } , [allposts , QueryS])
    const handleInputChange = (value) => {
        setisSuggestion(true);
        if(!value.trim()){
            dispatch(clearSearchQuery());
            setisSuggestion(false);
        }
        dispatch(setSearchQuery(value));
    }
    const handleKeyDown = (e) => {
        if(e.key === 'Enter' && QueryS.trim()){
            dispatch(setisSearching(true));
            setisSuggestion(false);
        }
    }
    return (
        <div className='h-16 w-1/2 flex justify-center relative  items-center'>
            <input 
            id='input1234'
            placeholder='Search Your Idea'
            className='h-12 text-2xl w-full pl-12 pr-4 py-2.5 rounded-2xl text-black dark:text-white bg-zinc-300 outline-none border dark:bg-zinc-900 border-gray-600'
            value={QueryS}
            onChange={(e) => handleInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            />
            {QueryS && (
                <button
                    type="button"
                     onClick={() => {
                     dispatch(clearSearchQuery());
                     setisSuggestion(false);
                     }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-white"
                >
                    <X size={22} />
                </button>
            )}
         {isSuggestion && suggestedpost.length > 0 && (
    <div className="
        absolute top-full left-0 mt-3
        w-full z-50
        bg-white dark:bg-zinc-900
        border border-gray-200 dark:border-zinc-700
        rounded-2xl
        shadow-2xl
        overflow-hidden
        animate-in fade-in slide-in-from-top-2
    ">
        <div className="
            px-5 py-3
            border-b border-gray-200 dark:border-zinc-700
            flex justify-between items-center
        ">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
                Suggested Posts
            </span>

            <span className="text-xs text-gray-400">
                {suggestedpost.length} results
            </span>
        </div>

        <ul className="max-h-80 overflow-y-auto p-2">
            {suggestedpost.slice(0 , 5).map((post) => (
                <li key={post.$id}>
                    <div className="
                        flex items-center justify-between
                        gap-3 p-3
                        rounded-xl
                        cursor-pointer
                        hover:bg-gray-100
                        dark:hover:bg-zinc-800
                        transition-all duration-200
                    ">
                        <Link
                            to={`/post/${post.$id}`}
                            className="flex-1 min-w-0"
                        >
                            <h3 className="
                                text-sm font-semibold
                                text-gray-800 dark:text-gray-100
                                truncate
                            ">
                                {post.title}
                            </h3>

                            <p className="
                                text-xs text-gray-500
                                dark:text-gray-400
                                mt-1
                            ">
                                Read article →
                            </p>
                        </Link>

                        <button
                            type="button"
                            onClick={() => {
    setsuggestedpost((prev) =>
        prev.filter((item) => item.$id !== post.$id)
    );
}}
                            className="
                                p-2 rounded-lg
                                text-gray-400
                                hover:text-red-500
                                hover:bg-red-50
                                dark:hover:bg-red-500/10
                                transition-all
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