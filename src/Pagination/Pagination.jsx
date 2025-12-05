import React from "react";

export function Pagination({ currentPage, setCurrentPage, totalPages }) {
  const calculatePages = () => {
    const pages = [];

    let start;
    if (currentPage <= 3) {
      start = 1;
    } else {
      start = Math.floor((currentPage - 1) / 3) * 3 + 1;
    }
    let end = Math.min(start + 2, totalPages);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const goToPage = (page) => {
    setCurrentPage(page);
  };

  const previous = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const next = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => {
          previous();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        disabled={currentPage === 1}
        className="p-1 bg-yellow-300 rounded hover:bg-yellow-400 disabled:bg-yellow-400 disabled:cursor-not-allowed"
      >
        Previous
      </button>

      {calculatePages().map((page) => (
        <button
          key={page}
          onClick={() => {
            goToPage(page);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className={`p-1 rounded ${
            page === currentPage
              ? "bg-yellow-600 "
              : "bg-yellow-300 hover:bg-yellow-400"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => {
          next();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        disabled={currentPage === totalPages}
        className="p-1 bg-yellow-300 rounded hover:bg-yellow-400 disabled:bg-yellow-400 disabled:cursor-not-allowed"
      >
        Next
      </button>
    </div>
  );
}
