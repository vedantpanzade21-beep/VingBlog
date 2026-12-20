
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
    className=" fixed   top-20 right-0 overflow-y-auto overflow-x-hidden scroll-smooth z-50 h-[calc(100vh-5rem)] w-150 max-w-[90vw] bg-white dark:bg-zinc-900 border-l border-gray-200 dark:border-gray-800 shadow-xl transition-transform duration-300 ease-in-out">
                <Headerf
                onToggle={onToggle}
                isOpen={isOpen}
                />
            <main>
            <div
            className='m-6'
            >
                <ColorAccent />
            </div>
            <div
             className='m-6'
            >
                <ThemeChange />
            </div>
            <div
             className='m-6'
            >
              <CustomColor />
            </div>
            </main>
        </aside>
    );
}