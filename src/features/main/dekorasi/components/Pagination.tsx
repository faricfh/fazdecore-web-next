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
    if (pageNumber !== currentPage && pageNumber > 0 && pageNumber <= totalPages) {
      onPageChange(pageNumber);
    }
  };

  const pageButtonClass = (active: boolean) =>
    `mx-1 rounded-full border px-3 py-1 text-sm transition ${
      active
        ? "border-transparent bg-[#c5a46d] text-white"
        : "border-[#e3d8c7] text-[#7a6c59] hover:bg-[#faf5ed]"
    }`;

  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPageNumbersToShow = 5;

    if (totalPages <= maxPageNumbersToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <button key={i} className={pageButtonClass(currentPage === i)} onClick={() => handleClick(i)}>
            {i}
          </button>,
        );
      }
      return pageNumbers;
    }

    if (currentPage <= 3) {
      for (let i = 1; i <= 3; i++) {
        pageNumbers.push(
          <button key={i} className={pageButtonClass(currentPage === i)} onClick={() => handleClick(i)}>
            {i}
          </button>,
        );
      }
      pageNumbers.push(
        <span key="ellipsis" className="mx-1 px-2 py-1 text-[#9a8b77]">
          ...
        </span>,
      );
      pageNumbers.push(
        <button
          key={totalPages}
          className={pageButtonClass(currentPage === totalPages)}
          onClick={() => handleClick(totalPages)}
        >
          {totalPages}
        </button>,
      );
      return pageNumbers;
    }

    if (currentPage > 3 && currentPage < totalPages - 2) {
      pageNumbers.push(
        <button key={1} className={pageButtonClass(currentPage === 1)} onClick={() => handleClick(1)}>
          1
        </button>,
      );
      pageNumbers.push(
        <span key="ellipsis1" className="mx-1 px-2 py-1 text-[#9a8b77]">
          ...
        </span>,
      );
      pageNumbers.push(
        <button key={currentPage} className={pageButtonClass(true)} onClick={() => handleClick(currentPage)}>
          {currentPage}
        </button>,
      );
      pageNumbers.push(
        <span key="ellipsis2" className="mx-1 px-2 py-1 text-[#9a8b77]">
          ...
        </span>,
      );
      pageNumbers.push(
        <button
          key={totalPages}
          className={pageButtonClass(currentPage === totalPages)}
          onClick={() => handleClick(totalPages)}
        >
          {totalPages}
        </button>,
      );
      return pageNumbers;
    }

    pageNumbers.push(
      <button key={1} className={pageButtonClass(currentPage === 1)} onClick={() => handleClick(1)}>
        1
      </button>,
    );
    pageNumbers.push(
      <span key="ellipsis" className="mx-1 px-2 py-1 text-[#9a8b77]">
        ...
      </span>,
    );
    for (let i = totalPages - 2; i <= totalPages; i++) {
      pageNumbers.push(
        <button key={i} className={pageButtonClass(currentPage === i)} onClick={() => handleClick(i)}>
          {i}
        </button>,
      );
    }

    return pageNumbers;
  };

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center">
      <button
        className={`mx-1 rounded-full border px-3 py-1 text-sm transition ${
          currentPage === 1
            ? "cursor-not-allowed border-[#efe5d8] text-[#b4a798]"
            : "border-[#e3d8c7] text-[#7a6c59] hover:bg-[#faf5ed]"
        }`}
        onClick={() => handleClick(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Sebelumnya
      </button>

      {renderPageNumbers()}

      <button
        className={`mx-1 rounded-full border px-3 py-1 text-sm transition ${
          currentPage === totalPages
            ? "cursor-not-allowed border-[#efe5d8] text-[#b4a798]"
            : "border-[#e3d8c7] text-[#7a6c59] hover:bg-[#faf5ed]"
        }`}
        onClick={() => handleClick(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Berikutnya
      </button>
    </div>
  );
}
