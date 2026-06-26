import React, { useState, useEffect } from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch: (searchTerm: string) => void;
}

export default function SearchBar({ value, onChange, onSearch }: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localValue);
  };

  const handleClear = () => {
    setLocalValue("");
    onChange("");
    onSearch("");
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-xl">
      <div className="flex items-stretch border-2 border-brand-espresso bg-white">
        <div className="flex items-center pl-4 text-brand-espresso/60">
          <Search size={18} />
        </div>
        
        <input
          id="movie-search"
          type="text"
          value={localValue}
          onChange={(e) => {
            setLocalValue(e.target.value);
            onChange(e.target.value);
          }}
          placeholder="Search archives..."
          className="w-full bg-white py-3 px-3 text-[14px] font-medium text-brand-espresso placeholder-brand-espresso/40 focus:outline-none"
        />

        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="px-2 text-brand-espresso/40 hover:text-brand-gold transition-colors"
            title="Clear search"
          >
            <X size={16} />
          </button>
        )}

        <button
          type="submit"
          className="bg-brand-espresso px-6 font-bold uppercase tracking-widest text-[11px] text-white hover:bg-brand-gold hover:text-white transition-colors border-l-2 border-brand-espresso"
        >
          Search
        </button>
      </div>
    </form>
  );
}
