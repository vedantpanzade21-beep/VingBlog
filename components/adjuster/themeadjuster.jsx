
import { useDispatch, useSelector } from 'react-redux';
import { changeTheme } from '../../theme/themeslice';
import { Moon, Sun } from 'lucide-react';

export default function ThemeChange({
    className = ""
}) {
    const dispatch = useDispatch();

    const theme = useSelector(
        (state) => state.theme?.themeMode
    );

    return (
        <div className={`w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-lg ${className}`}>

            {/* Header */}
            <div className="mb-5">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                    Appearance
                </h2>

                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    Choose your preferred interface theme.
                </p>
            </div>

            {/* Theme Options */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3">

                {/* Light Theme */}
                <button
                    onClick={() => dispatch(changeTheme('light'))}
                    aria-pressed={theme === 'light'}
                    className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md
                    ${theme === 'light'
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-700'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                >
                    <Sun
                        size={30}
                        strokeWidth={2}
                        className="transition-transform duration-300 group-hover:rotate-45"
                    />

                    <span className="font-semibold text-sm">
                        Light Mode
                    </span>

                    {theme === 'light' && (
                        <span className="text-xs font-medium">
                            Active Theme
                        </span>
                    )}
                </button>

                {/* Dark Theme */}
                <button
                    onClick={() => dispatch(changeTheme('dark'))}
                    aria-pressed={theme === 'dark'}
                    className={`flex flex-col items-center justify-center gap-3 rounded-xl border-2 p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md
                    ${theme === 'dark'
                        ? 'border-cyan-500 bg-zinc-800 text-cyan-400'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                >
                    <Moon
                        size={30}
                        strokeWidth={2}
                    />

                    <span className="font-semibold text-sm">
                        Dark Mode
                    </span>

                    {theme === 'dark' && (
                        <span className="text-xs font-medium">
                            Active Theme
                        </span>
                    )}
                </button>

            </div>
        </div>
    );
}
