'use client';

import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/utils/helpers';
import { ChevronDown } from 'lucide-react';

export interface DropdownItem {
    label: string;
    value: string | number;
    icon?: React.ReactNode;
    disabled?: boolean;
    divider?: boolean;
    danger?: boolean;
}

export interface DropdownProps {
    trigger: React.ReactNode;
    items: DropdownItem[];
    onSelect?: (value: string | number) => void;
    placement?: 'bottom-left' | 'bottom-right' | 'top-left' | 'top-right';
    className?: string;
    disabled?: boolean;
}

export const Dropdown: React.FC<DropdownProps> = ({
    trigger,
    items,
    onSelect,
    placement = 'bottom-left',
    className,
    disabled = false,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const placementClasses = {
        'bottom-left': 'top-full left-0 mt-2',
        'bottom-right': 'top-full right-0 mt-2',
        'top-left': 'bottom-full left-0 mb-2',
        'top-right': 'bottom-full right-0 mb-2',
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            !disabled && setIsOpen(!isOpen);
        }
    };

    const handleSelect = (item: DropdownItem) => {
        if (item.disabled) return;
        onSelect?.(item.value);
        setIsOpen(false);
    };

    return (
        <div ref={dropdownRef} className="relative inline-block">
            <div
                onClick={() => !disabled && setIsOpen(!isOpen)}
                onKeyDown={handleKeyDown}
                className={cn('cursor-pointer', disabled && 'cursor-not-allowed opacity-50')}
                role="button"
                tabIndex={disabled ? -1 : 0}
                aria-haspopup="true"
                aria-expanded={isOpen}
            >
                {trigger}
            </div>

            {isOpen && (
                <div
                    className={cn(
                        'absolute z-50 min-w-[200px] bg-white rounded-lg shadow-lg border border-gray-200 py-1',
                        placementClasses[placement],
                        className
                    )}
                >
                    {items.map((item, index) => (
                        <React.Fragment key={index}>
                            {item.divider ? (
                                <hr className="my-1 border-gray-200" />
                            ) : (
                                <button
                                    onClick={() => handleSelect(item)}
                                    disabled={item.disabled}
                                    className={cn(
                                        'w-full px-4 py-2 text-left text-sm transition-colors',
                                        'hover:bg-gray-50 flex items-center gap-2',
                                        item.disabled && 'opacity-50 cursor-not-allowed',
                                        item.danger && 'text-red-600 hover:bg-red-50'
                                    )}
                                >
                                    {item.icon && <span className="w-4 h-4">{item.icon}</span>}
                                    {item.label}
                                </button>
                            )}
                        </React.Fragment>
                    ))}
                </div>
            )}
        </div>
    );
};

Dropdown.displayName = 'Dropdown';
