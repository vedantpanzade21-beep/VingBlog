
export default function Pagination({ currentPage, totalPages, onPageChange }) {

    const getPages = () => {
        const pages = [];

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            pages.push(1);

            if (currentPage > 4) {
                pages.push("...");
            }

            const start = Math.max(2, currentPage - 2);
            const end = Math.min(totalPages - 1, currentPage + 2);

            for (let i = start; i <= end; i++) {
                pages.push(i);
            }

            if (currentPage < totalPages - 3) {
                pages.push("...");
            }

            pages.push(totalPages);
        }

        return pages;
    };

    if (totalPages <= 1) return null;

    const buttonStyle = `
        min-w-10 h-10 px-3
        rounded-lg border
        flex items-center justify-center
        text-sm font-medium
        transition-all duration-200
    `;

    return (
        <div className="flex justify-center items-center gap-2 flex-wrap mt-12 mb-8">

            {/* Previous */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${buttonStyle}
                    bg-white dark:bg-zinc-800
                    border-gray-200 dark:border-zinc-700
                    text-gray-600 dark:text-white
                    hover:border-cyan-500
                    disabled:opacity-40 disabled:cursor-not-allowed
                `}
            >
                &lt;
            </button>

            {/* Page Numbers */}
            {getPages().map((page, index) => (
                page === "..." ? (
                    <span
                        key={`dots-${index}`}
                        className="px-1 text-gray-400"
                    >
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        aria-current={currentPage === page ? "page" : undefined}
                        className={`${buttonStyle}
                            ${currentPage === page
                                ? "bg-cyan-600 text-white border-cyan-600 shadow-md shadow-cyan-500/20"
                                : "bg-white dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-white hover:border-cyan-500 hover:text-cyan-600"
                            }
                        `}
                    >
                        {page}
                    </button>
                )
            ))}

            {/* Next */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`${buttonStyle}
                    bg-white dark:bg-zinc-800
                    border-gray-200 dark:border-zinc-700
                    text-gray-600 dark:text-white
                    hover:border-cyan-500
                    disabled:opacity-40 disabled:cursor-not-allowed
                `}
            >
                &gt;
            </button>

        </div>
    );
}
