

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
            w-full space-y-2
            rounded-2xl
            border border-gray-200 dark:border-zinc-800
            bg-white dark:bg-zinc-900
            p-4 shadow-sm
        ">

            <div className="flex items-center gap-3">
            </div>

            <div className="space-y-0.5">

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
