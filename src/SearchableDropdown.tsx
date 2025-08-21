import React, { useState, useRef, useEffect } from "react";

export interface Option {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
}

export interface Props {
  options: Option[];
  multiple?: boolean;
  searchable?: boolean;
  onChange?: (value: Option | Option[] | null) => void;
}

export const SearchableDropdown: React.FC<Props> = ({ options, multiple, searchable = true, onChange }) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Option[] | Option | null>(
    multiple ? [] : null
  );
  const btnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const filtered = searchable 
    ? options.filter((opt) =>
        opt.label.toLowerCase().includes(search.toLowerCase())
      )
    : options;

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        btnRef.current && 
        !btnRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    // Close dropdown when pressing ESC key
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  function commitChange(option: Option) {
    if (multiple) {
      const arr = Array.isArray(selected) ? [...selected] : [];
      const exists = arr.find((o) => o.value === option.value);
      let newVal: Option[];
      if (exists) {
        newVal = arr.filter((o) => o.value !== option.value);
      } else {
        newVal = [...arr, option];
      }
      setSelected(newVal);
      onChange?.(newVal);
    } else {
      setSelected(option);
      onChange?.(option);
      setOpen(false);
    }
  }

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger */}
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="min-w-[320px] w-full h-10 px-3 py-1 bg-white border border-gray-300 rounded-sm shadow-sm hover:shadow focus:outline-none focus:ring-2 focus:ring-gray-200 flex items-center justify-between gap-2 flex-wrap"
      >
        <span className="flex-1 flex flex-wrap gap-2 items-center">
          {multiple ? (
            Array.isArray(selected) && selected.length > 0 ? (
              selected.map((opt) => (
                <span
                  key={String(opt.value)}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-gray-100 border border-gray-300 text-xs"
                >
                  {opt.label}
                  <button
                    className="p-1 rounded-full hover:bg-gray-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      commitChange(opt);
                    }}
                  >
                    ✕
                  </button>
                </span>
              ))
            ) : (
              <span className="h-5" />
            )
          ) : selected && !Array.isArray(selected) ? (
            <span className="truncate">{selected.label}</span>
          ) : (
            <span className="text-gray-400">Select an option</span>
          )}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className={`w-4 h-4 transition-transform duration-200 flex-shrink-0 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
        >
          <path d="m12 15-5-5h10z" />
        </svg>
      </button>

      {open && (
        <div className="absolute mt-1 w-full bg-white border border-gray-300 rounded-sm shadow-lg z-10 max-h-64">
          {searchable && (
            <div className="relative border-b">
              <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-8 pr-8 py-2 outline-none rounded-t-lg"
                placeholder="Search..."
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
          <ul className={`overflow-y-auto ${searchable ? 'max-h-52' : 'max-h-64'}`}>
            {filtered.map((opt) => {
              const isSelected = multiple
                ? Array.isArray(selected) &&
                  selected.some((o) => o.value === opt.value)
                : (selected as Option | null)?.value === opt.value;
              
                             // Highlight search term in label
               const highlightLabel = (label: string, searchTerm: string) => {
                 if (!searchTerm || !searchable) return label;
                 const regex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
                 const parts = label.split(regex);
                 return parts.map((part, index) => 
                   regex.test(part) ? (
                     <span key={index} className="font-bold bg-yellow-200">{part}</span>
                   ) : (
                     part
                   )
                 );
               };
              
              return (
                <li
                  key={String(opt.value)}
                  onClick={() => commitChange(opt)}
                  className={`px-3 py-2 cursor-pointer flex items-center gap-2 ${
                    isSelected ? "bg-green-50" : "hover:bg-gray-100"
                  }`}
                >
                  {opt.icon && <span>{opt.icon}</span>}
                  <span className="truncate">{highlightLabel(opt.label, search)}</span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
};

