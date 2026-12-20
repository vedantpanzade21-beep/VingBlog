
import { LayoutGrid } from 'lucide-react';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSelectedCategory } from '../../slices/CategorySlice';

export default function Category() {
    const category = useSelector((state) => state.category?.selectedCategory);
    const AllCategory = useSelector((state) => state.category?.categorys)
    const dispatch = useDispatch();
    const options = [
        "All",
        "AI & Technology",
        "Programming",
        "Educational",
        "News & Updates",
        "Gaming",
        "Science",
        "Business",
        "General & Lifestyle",
        "Others"
    ];
    const HandleCategory = (category) => {
        dispatch(setSelectedCategory(category));
        dispatch(AllCategory(options))
    }
    return (
        <div className="
            w-full space-y-4
            rounded-2xl
            border border-gray-200 dark:border-zinc-800
            bg-white dark:bg-zinc-900
            p-4 shadow-sm
        ">

            <div className="flex items-center gap-3">
                <div className="
                    flex items-center justify-center
                    h-10 w-10 shrink-0
                    rounded-xl
                    accent-bg-30
                    accent-text
                ">
                    <LayoutGrid size={21} 
                    className='accent-text'
                    />
                </div>

                <div className="min-w-0">
                    <h2 className="
                        text-base font-bold
                        text-gray-800 dark:text-gray-100
                    ">
                        Posts Category
                    </h2>

                    <p className="
                        text-xs mt-0.5
                        text-gray-500 dark:text-gray-400
                    ">
                        Explore posts by category
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                <label className="
                    block text-xs font-semibold
                    tracking-wider
                    text-gray-600 dark:text-gray-300
                ">
                    SELECT CATEGORY
                </label>

                <div className="flex flex-wrap gap-2">
                    {options.map((option) => (
                        <button
                            key={option}
                            onClick={() => HandleCategory(option)}
                            className={`
                                rounded-full px-4 py-2
                                text-sm font-medium
                                border transition-all duration-200
                                ${
                                    category === option
                                    ? 'accent-bg text-white border-transparent shadow-md scale-[1.02]'
                                    : `
                                        bg-gray-50 text-gray-700
                                        border-gray-200
                                        hover:accent-bg hover:text-white
                                        hover:border-transparent

                                        dark:bg-zinc-800
                                        dark:text-gray-300
                                        dark:border-zinc-700
                                        dark:hover:accent-bg
                                        dark:hover:text-white
                                    `
                                }
                            `}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            </div>

        </div>
    );
}
