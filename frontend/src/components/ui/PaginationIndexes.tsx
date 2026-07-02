type Props = {
    currentPage: number;     // page hiện tại (0-based)
    totalPages: number;
    onPageChange: (page: number) => void;
};

export function PaginationIndexes({ currentPage, totalPages, onPageChange }: Props) {

    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i);

    return (
        <div>

            {/* Prev */}
            <button
                disabled={currentPage === 0}
                onClick={() => onPageChange(currentPage - 1)}
            >
                {"<<"}
            </button>

            {/* Page numbers */}
            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    style={{
                        fontWeight: currentPage === page ? "bold" : "normal",
                        background: currentPage === page ? "#ddd" : "transparent",
                        padding: "4px 8px",
                        borderRadius: 4
                    }}
                >
                    {page + 1}  {/* hiển thị về 1-based */}
                </button>
            ))}

            {/* Next */}
            <button
                disabled={currentPage === totalPages - 1}
                onClick={() => onPageChange(currentPage + 1)}
            >
                {">>"}
            </button>

        </div>
    );
};
