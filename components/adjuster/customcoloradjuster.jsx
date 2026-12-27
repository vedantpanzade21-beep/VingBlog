
import { changeColor } from '../../theme/colorslice';
import { useDispatch, useSelector } from 'react-redux';
import { HexColorPicker } from 'react-colorful';

export default function CustomColor() {
    const dispatch = useDispatch();

    const color = useSelector(
        (state) => state.colors?.color
    );

    const selectedColor = color || 'var(--accent-color)';

    return (
        <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-5 sm:p-6 shadow-lg">

            {/* Header */}
            <div className="mb-5">
                <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                    Custom Accent Color
                </h2>

                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Choose any color to personalize your interface.
                </p>
            </div>

            {/* Color Picker and Preview */}
            <div className="flex flex-wrap items-center gap-6">

                {/* Picker */}
                <div className="w-full max-w-56 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
                    <HexColorPicker
                        color={selectedColor}
                        onChange={(newcolor) => dispatch(changeColor(newcolor))}
                        className="!w-full"
                    />
                </div>

                {/* Individual Preview */}
                <div className="flex flex-col items-center gap-3">

                    <div
                        className="h-24 w-24 rounded-2xl border-2 border-zinc-300 dark:border-zinc-600 shadow-lg transition-colors duration-200"
                        style={{
                            backgroundColor: selectedColor
                        }}
                    />

                    <div className="text-center">
                        <h3 className="text-sm font-semibold text-zinc-800 dark:text-white">
                            Color Preview
                        </h3>

                        <p className="mt-1 font-mono text-sm uppercase text-zinc-500 dark:text-zinc-400">
                            {selectedColor}
                        </p>
                    </div>

                </div>

            </div>



        </div>
    );
}
