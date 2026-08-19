import React from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
const SearchFilter = ({ search, setSearch, sort, setSort }) => (
  <div className="search-panel">
    <div className="search-box"><Search className="w-5 h-5 text-orange-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search phones, laptops, cameras..." />{search && <button onClick={() => setSearch("")}><X /></button>}</div>
    <div className="sort-box"><SlidersHorizontal className="w-4 h-4" /><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option><option value="name">Name: A-Z</option></select></div>
  </div>
);
export default SearchFilter;
