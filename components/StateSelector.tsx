'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FaChevronDown, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';

interface State {
    name: string;
    slug: string;
}

interface StateSelectorProps {
    states: State[];
}

export default function StateSelector({ states }: StateSelectorProps) {
    const [selectedSlug, setSelectedSlug] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const router = useRouter();

    const selectedState = states.find(s => s.slug === selectedSlug);

    const handleCheck = () => {
        if (selectedSlug) {
            router.push(`/state/${selectedSlug}`);
        }
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-xl mx-auto" ref={dropdownRef}>
            <div className="relative w-full">
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
                        w-full flex items-center justify-between p-5 bg-white
                        border rounded-2xl transition-all duration-200 ease-in-out cursor-pointer
                        hover:border-emerald-400 group
                        items-center gap-3 text-left
                        ${isOpen
                            ? 'border-emerald-500 ring-4 ring-emerald-500/10 shadow-lg'
                            : 'border-gray-200 shadow-sm'
                        }
                    `}
                >
                    <div className="flex items-center gap-3">
                        <FaMapMarkerAlt className={`w-5 h-5 ${selectedSlug ? 'text-emerald-500' : 'text-gray-400 group-hover:text-emerald-400'} transition-colors duration-300`} />
                        <span className={`text-lg font-medium ${selectedSlug ? 'text-gray-900' : 'text-gray-500'}`}>
                            {selectedState ? selectedState.name : 'Select your state to begin'}
                        </span>
                    </div>
                    <FaChevronDown
                        className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-500' : ''}`}
                    />
                </button>

                {isOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                        <ul className="max-h-64 overflow-auto py-2">
                            {states.map((state) => (
                                <li key={state.slug}>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedSlug(state.slug);
                                            setIsOpen(false);
                                        }}
                                        className={`
                                            w-full relative z-10 px-5 py-3 text-left flex items-center justify-between group
                                            transition-colors duration-150 cursor-pointer
                                            ${selectedSlug === state.slug
                                                ? 'bg-emerald-50 text-emerald-700 font-medium'
                                                : 'text-gray-700 hover:bg-gray-50'
                                            }
                                        `}
                                    >
                                        <span className="text-base font-medium">{state.name}</span>
                                        {selectedSlug === state.slug && (
                                            <FaCheck className="w-4 h-4 text-emerald-600" />
                                        )}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <button
                onClick={handleCheck}
                disabled={!selectedSlug}
                className="
                    px-8 py-4 font-bold text-lg text-white transition-all duration-200
                    bg-emerald-500 rounded-2xl
                    hover:bg-emerald-600 hover:-translate-y-1 shadow-md hover:shadow-lg
                    focus:outline-none focus:ring-4 focus:ring-emerald-500/30
                    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none
                    whitespace-nowrap cursor-pointer active:scale-95
                "
            >
                Check Eligibility
            </button>
        </div>
    );
}
