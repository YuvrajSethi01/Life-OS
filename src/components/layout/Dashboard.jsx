import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

// Import views (will create these next)
import DailyPlanner from '../planner/DailyPlanner';
import WeeklyBoard from '../board/WeeklyBoard';
import HabitTracker from '../habits/HabitTracker';
import PomodoroTimer from '../focus/PomodoroTimer';

/**
 * Main Dashboard layout component
 */
const Dashboard = () => {
    const [currentView, setCurrentView] = useState('today');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const renderView = () => {
        switch (currentView) {
            case 'today':
                return <DailyPlanner />;
            case 'week':
                return <WeeklyBoard />;
            case 'habits':
                return <HabitTracker />;
            case 'focus':
                return <PomodoroTimer />;
            default:
                return <DailyPlanner />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <Header onMenuClick={() => setSidebarOpen(true)} />

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
                {/* Sidebar */}
                <Sidebar
                    currentView={currentView}
                    onViewChange={setCurrentView}
                    isOpen={sidebarOpen}
                    onClose={() => setSidebarOpen(false)}
                />

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                        {renderView()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
