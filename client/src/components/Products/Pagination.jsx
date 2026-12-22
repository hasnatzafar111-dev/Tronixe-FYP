import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumber = () => {
    const page = [];
    const maxVisible = 5;

    if(totalPages <= maxVisible) {
      for(let i = 1; i <= totalPages; i++) {
        page.push(i);
      }
    }else {
      if(currentPage <= 3) {
        for(let i = 1; i <= 4; i++) {
          page.push(i);
        }
        page.push("...");
        page.push(totalPages);
      } else if(currentPage >= totalPages - 2) {
        page.push(1);
        page.push("...");
        for(let i = totalPages - 3; i <= totalPages; i++) {
          page.push(i);
        }
      } else{
        page.push(1);
        page.push("...");
        for(let i = currentPage - 1; i <= currentPage + 1; i++) {
          page.push(i);
        }
        page.push("...");
        page.push(totalPages);
      }
    }
    
    return page;
  }
  return (
    <div className="flex items-center justify-center space-x-2 flex-wrap gap-y-2">
      {/* Previous Button */}
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5"/>
      </button>
      {/* Pages Numbers */}
      {getPageNumber().map((page, index) => (
        <button
          key={index}
          disabled={page === "..."}
          onClick={() => typeof page === "number" && onPageChange(page)}
          className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
            page === currentPage
              ? 'bg-primary text-primary-foreground'
              : page === "..."
              ? "cursor-default text-muted-foreground"
              : "glass-card hover:glow-on-hover text-foreground hover:text-primary"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="p-2 glass-card hover:glow-on-hover animate-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5"/>
      </button>
    </div>
  );
};

export default Pagination;
