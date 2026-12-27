
import SearchUI from './SearchComponent/searchUI';
import MenuComp from './MenuComp';
import SearchbtnIcon from './SearchIconbtn';
import { Logo } from './indexs';

export default function HomeHeader({
    isOpen,
    onToggle
}) {
    return (
       <header className="
    sticky top-0 z-30
    w-full min-h-16 sm:min-h-20
    flex flex-wrap sm:flex-nowrap
    items-center justify-between
    gap-3 sm:gap-5
    px-4 sm:px-6 lg:px-10
    py-3 sm:py-0
    bg-white/95 dark:bg-zinc-900/95
    backdrop-blur-md
    border-b border-gray-200 dark:border-zinc-800
    shadow-sm
    transition-colors duration-300
">

            {/* Logo */}
            <div className="shrink-0">
                <Logo className="
                    accent-text
                    text-xl sm:text-2xl
                    font-bold
                " />
            </div>

            {/* Search */}
            <div className="
                order-3 sm:order-0
                w-full sm:flex-1
                sm:max-w-xl
                sm:mx-auto
                min-w-0
            ">
                <SearchUI />
            </div>

            {/* Actions */}
            <div className="
                flex items-center justify-end
                gap-2 sm:gap-4
                shrink-0
                ml-auto sm:ml-0
            ">
                <SearchbtnIcon />

                <MenuComp
                    isOpen={isOpen}
                    onToggle={onToggle}
                />
            </div>

        </header>
    );
}
