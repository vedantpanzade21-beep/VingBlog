import React from 'react';
import { useSearchPosts } from '../hooks/usePosts';
import PostCard from './PostCard';
export default function Searchposts ()  {
    const {ResultSearch} = useSearchPosts()
    return (
       <div className="max-w-2xl mx-auto border-x border-gray-200 dark:border-zinc-800">

                        {ResultSearch.map((post) => (
                            <div
                                key={post.$id}
                                className="
                                    bg-white dark:bg-black
                                    border-b border-gray-200 dark:border-zinc-800
                                    px-5 py-4
                                    hover:bg-gray-50 dark:hover:bg-zinc-950
                                    transition-colors duration-200
                                "
                            >
                                <PostCard post={post} />
                            </div>
                        ))}

                    </div>
    );
}

