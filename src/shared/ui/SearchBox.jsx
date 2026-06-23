"use client";
import React from "react";
import { Search } from "lucide-react";

const SearchBox = ({ searchItems, setSearchItem }) => {
  return (
    <div
      className="
        flex items-center gap-2 
        px-3 py-2 rounded-[4px] border 
        border-gray-300 dark:border-gray-700 
        bg-white dark:bg-gray-900 
        w-full 
      "
    >
      <Search className="text-gray-500 dark:text-gray-400" size={18} />

      <input
        type="search"
        value={searchItems}
        placeholder="Search fields..."
        onChange={(e) => setSearchItem(e.target.value)}
        className="
          w-full bg-transparent 
          rounded-[8px]
          outline-none text-sm 
          placeholder:text-gray-400 
          dark:placeholder:text-gray-500
        "
      />
    </div>
    
  );
};

export default SearchBox;
