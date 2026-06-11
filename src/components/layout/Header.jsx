import React, { useState, useEffect } from 'react';
import { Calendar, CheckSquare, Target, Timer, TrendingUp, Menu, X } from 'lucide-react';
import { formatDate } from '../../utils/dateHelpers';
import { getRandomQuote, MOTIVATION_CATEGORIES, getTimeBasedGreeting } from '../../utils/motivationQuotes';

/**
 * App Header component
 */
const Header = ({ onMenuClick }) => {
    const [quote, setQuote] = useState('');

    useEffect(() => {
        // Set initial quote
        setQuote(getRandomQuote(MOTIVATION_CATEGORIES.GENERAL));

        // Rotate quote every 30 seconds
        const interval = setInterval(() => {
            setQuote(getRandomQuote(MOTIVATION_CATEGORIES.GENERAL));
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
            <div className="px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex items-center justify-between">
                    {/* Left: Logo and Menu */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <Menu size={24} className="text-gray-600" />
                        </button>

                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                                <Target className="text-white" size={24} />
                            </div>
                            <div>
                                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">LifeOS</h1>
                                <p className="text-xs text-gray-500 hidden sm:block">Your Personal Life Manager</p>
                            </div>
                        </div>
                    </div>

                    {/* Center: Date and Greeting */}
                    <div className="hidden md:flex flex-col items-center">
                        <p className="text-sm font-medium text-gray-600">{formatDate(new Date())}</p>
                        <p className="text-xs text-gray-500">{getTimeBasedGreeting()}</p>
                    </div>

                    {/* Right: Motivational Quote */}
                    <div className="hidden lg:block max-w-xs">
                        <p className="text-sm text-gray-700 italic animate-fade-in">
                            {quote}
                        </p>
                    </div>
                </div>

                {/* Mobile motivational quote */}
                <div className="lg:hidden mt-3 pt-3 border-t border-gray-100">
                    <p className="text-sm text-gray-700 italic text-center animate-fade-in">
                        {quote}
                    </p>
                </div>
            </div>
        </header>
    );
};

export default Header;
