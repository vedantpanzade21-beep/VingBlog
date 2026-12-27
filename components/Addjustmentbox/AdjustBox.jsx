
import ThemeChange from '../adjuster/themeadjuster';
import ColorAccent from '../adjuster/coloradjuster';
import CustomColor from '../adjuster/customcoloradjuster';
import Headerf from '../adjuster/headerf';
export default function AdjustBox({
    isOpen,
    onToggle
}) {
    return (
       <aside
    className="fixed inset-x-0 bottom-0 top-16 z-50 overflow-y-auto overflow-x-hidden scroll-smooth bg-white shadow-xl dark:bg-zinc-900 sm:inset-x-auto sm:right-0 sm:top-20 sm:h-[calc(100dvh-5rem)] sm:w-[min(36rem,90vw)] sm:border-l sm:border-gray-200 dark:sm:border-gray-800">
                <Headerf
                onToggle={onToggle}
                isOpen={isOpen}
                />
            <main>
            <div
            className="m-4 sm:m-6"
            >
                <ColorAccent />
            </div>
            <div
             className="m-4 sm:m-6"
            >
                <ThemeChange />
            </div>
            <div
             className="m-4 sm:m-6"
            >
              <CustomColor />
            </div>
            </main>
        </aside>
    );
}