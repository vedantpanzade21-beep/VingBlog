
import { useDispatch, useSelector } from 'react-redux';
import { changeColor } from '../../theme/colorslice';

export default function ColorAccent() {
    const dispatch = useDispatch();

    const accents = [
        { colorId: 1, name: 'Ving Cyan', colorCode: '#0891B2' },
        { colorId: 2, name: 'Glow Green', colorCode: '#22C55E' },
        { colorId: 3, name: 'Attack Red', colorCode: '#EF4444' },
        { colorId: 4, name: 'Blussy Yellow', colorCode: '#EAB308' },
        { colorId: 5, name: 'Story Purple', colorCode: '#A855F7' },
        { colorId: 6, name: 'Shield Orange', colorCode: '#F97316' },
        { colorId: 7, name: 'Pop Blue', colorCode: '#008CFF' },
        { colorId: 8, name: 'Royal Gold', colorCode: '#D4AF37' },
        { colorId: 9, name: 'Dynamic Gray', colorCode: '#64748B' },
    ];

    return (
        <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 sm:p-7 shadow-lg">

            {/* Header */}
            <div className="mb-7">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    Color Theme
                </h2>

                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Customize Your BLog With Beautiful Accent
                </p>
            </div>

            {/* Accent Colors */}
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">

                {accents.map((accent) => (
                    <button
                        key={accent.colorId}
                        onClick={() => dispatch(changeColor(accent.colorCode))}
                        className="group flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 p-3 text-left transition-all duration-200 hover:border-zinc-400 dark:hover:border-zinc-500 hover:shadow-md hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
                    >

                        {/* Color Preview */}
                        <span
                            style={{
                                backgroundColor: accent.colorCode
                            }}
                            className="h-10 w-10 shrink-0 rounded-full ring-2 ring-transparent ring-offset-2 ring-offset-white dark:ring-offset-zinc-900 group-hover:ring-zinc-300 dark:group-hover:ring-zinc-500 transition-all duration-200"
                        />

                        {/* Color Information */}
                        <span className="min-w-0 flex flex-col">
                            <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 truncate">
                                {accent.name}
                            </span>
                        </span>

                    </button>
                ))}

            </div>
        </div>
    );
}
