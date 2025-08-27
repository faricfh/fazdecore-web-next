import React from "react";

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (pageNumber: number) => void;
}

export function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const handleClick = (pageNumber: number) => {
    if (
      pageNumber !== currentPage &&
      pageNumber > 0 &&
      pageNumber <= totalPages
    ) {
      onPageChange(pageNumber);
    }
  };

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPageNumbersToShow = 5;

    if (totalPages <= maxPageNumbersToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <button
            key={i}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === i
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(i)}
          >
            {i}
          </button>
        );
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 3; i++) {
          pageNumbers.push(
            <button
              key={i}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === i
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(i)}
          >
            {i}
          </button>
        );
        }
        pageNumbers.push(
          <span key="ellipsis" className="mx-1 px-3 py-1 text-gray-500">
            ...
          </span>
        );
        pageNumbers.push(
          <button
            key={totalPages}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === totalPages
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(totalPages)}
          >
            {totalPages}
          </button>
        );
      } else if (currentPage > 3 && currentPage < totalPages - 2) {
        pageNumbers.push(
          <button
            key={1}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === 1
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(1)}
          >
            1
          </button>
        );
        pageNumbers.push(
          <span key="ellipsis1" className="mx-1 px-3 py-1 text-gray-500">
            ...
          </span>
        );
        pageNumbers.push(
          <button
            key={currentPage}
            className="mx-1 px-3 py-1 rounded-full bg-gold text-white border border-transparent"
            onClick={() => handleClick(currentPage)}
          >
            {currentPage}
          </button>
        );
        pageNumbers.push(
          <span key="ellipsis2" className="mx-1 px-3 py-1 text-gray-500">
            ...
          </span>
        );
        pageNumbers.push(
          <button
            key={totalPages}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === totalPages
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(totalPages)}
          >
            {totalPages}
          </button>
        );
      } else {
        pageNumbers.push(
          <button
            key={1}
            className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
              currentPage === 1
                ? "bg-gold text-white border-transparent"
                : "border-white/10 text-gray-300 hover:bg-white/5"
            }`}
            onClick={() => handleClick(1)}
          >
            1
          </button>
        );
        pageNumbers.push(
          <span key="ellipsis" className="mx-1 px-3 py-1 text-gray-500">
            ...
          </span>
        );
        for (let i = totalPages - 2; i <= totalPages; i++) {
          pageNumbers.push(
            <button
              key={i}
              className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
                currentPage === i
                  ? "bg-gold text-white border-transparent"
                  : "border-white/10 text-gray-300 hover:bg-white/5"
              }`}
              onClick={() => handleClick(i)}
            >
              {i}
            </button>
          );
        }
      }
    }

    return pageNumbers;
  };

  return (
    <div className="flex justify-center items-center mt-8 flex-wrap">
      <button
        className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
          currentPage === 1
            ? "border-white/10 text-gray-500 cursor-not-allowed"
            : "border-white/10 text-gray-300 hover:bg-white/5"
        }`}
        onClick={() => handleClick(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Sebelumnya
      </button>

      {renderPageNumbers()}

      <button
        className={`mx-1 px-3 py-1 rounded-full cursor-pointer border ${
          currentPage === totalPages
            ? "border-white/10 text-gray-500 cursor-not-allowed"
            : "border-white/10 text-gray-300 hover:bg-white/5"
        }`}
        onClick={() => handleClick(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Berikutnya
      </button>
    </div>
  );
}
