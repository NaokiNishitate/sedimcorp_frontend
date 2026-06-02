'use client';

import React, { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';
import { cn } from '@/utils/helpers';

interface SearchBarProps {
    onSearch: (query: string) => void;
    placeholder?: string;
    initialValue?: string;
    debounceDelay?: number;
    className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
    onSearch,
    placeholder = 'Buscar...',
    initialValue = '',
    debounceDelay = 500,
    className,
}) => {
    const [query, setQuery] = useState(initialValue);
    const debouncedQuery = useDebounce(query, debounceDelay);
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        onSearch(debouncedQuery);
    }, [debouncedQuery, onSearch]);

    const handleClear = () => {
        setQuery('');
    };

    return (
        <div className={cn('relative group w-full', className)}>
            <div className={cn(
                "absolute inset-0 bg-primary-500/5 blur-xl transition-opacity duration-300 rounded-[32px]",
                isFocused ? "opacity-100" : "opacity-0"
            )}></div>
            
            <div className={cn(
                "relative flex items-center bg-gray-50/50 dark:bg-navy-800/50 border-2 transition-all duration-300 rounded-2xl overflow-hidden",
                isFocused 
                    ? "border-primary-500 bg-white dark:bg-navy-900 shadow-xl shadow-primary-500/10 scale-[1.01]" 
                    : "border-transparent group-hover:border-gray-200 dark:group-hover:border-navy-700"
            )}>
                <div className="pl-5">
                    <Search className={cn(
                        "w-5 h-5 transition-colors duration-300",
                        isFocused ? "text-primary-500" : "text-gray-400 dark:text-navy-500"
                    )} />
                </div>
                
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className="w-full pl-4 pr-12 py-4 bg-transparent outline-none text-navy-700 dark:text-white font-bold placeholder:text-gray-400 dark:placeholder:text-navy-600 transition-all"
                />
                
                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute right-4 p-1.5 rounded-lg bg-gray-200/50 dark:bg-navy-700/50 text-gray-500 dark:text-gray-400 hover:bg-red-500 hover:text-white dark:hover:bg-red-500 dark:hover:text-white transition-all animate-fade-in"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>
        </div>
    );
};

SearchBar.displayName = 'SearchBar';
