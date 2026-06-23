"use client"
import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const Page = Number(currentPage);

  const next = () => {
    if (Page < totalPages) {
      onPageChange(Page + 1);
    }
  };

  const previous = () => {
    if (Page > 1) {
      onPageChange(Page - 1);
    }
  };

  const goToPage = (page) => {
    onPageChange(page);
  };

  const renderPageNumbers = () => {
    const pages = [];

    pages.push(
      <button
        key={1}
        onClick={() => goToPage(1)}
        className={`px-3 py-1 border rounded ${
          Page === 1
            ? "bg-blue-500 text-white border-blue-500"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        1
      </button>,
    );

    if (Page > 3) {
      pages.push(
        <span key="dots-start" className="px-2 py-1">
          ...
        </span>,
      );
    }

    for (
      let i = Math.max(2, Page - 1);
      i <= Math.min(totalPages - 1, Page + 1);
      i++
    ) {
      pages.push(
        <button
          key={i}
          onClick={() => goToPage(i)}
          className={`px-3 py-1 border rounded ${
            Page === i
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {i}
        </button>,
      );
    }

    if (Page < totalPages - 2) {
      pages.push(
        <span key="dots-end" className="px-2 py-1">
          ...
        </span>,
      );
    }

    if (totalPages > 1) {
      pages.push(
        <button
          key={totalPages}
          onClick={() => goToPage(totalPages)}
          className={`px-3 py-1 border rounded ${
            Page === totalPages
              ? "bg-blue-500 text-white border-blue-500"
              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
          }`}
        >
          {totalPages}
        </button>,
      );
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        onClick={previous}
        disabled={Page === 1}
        className={`px-4 py-2 border rounded ${
          Page === 1
            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        Previous
      </button>

      <div className="flex items-center gap-1">{renderPageNumbers()}</div>

      <button
        onClick={next}
        disabled={Page === totalPages}
        className={`px-4 py-2 border rounded ${
          Page === totalPages
            ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
        }`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;