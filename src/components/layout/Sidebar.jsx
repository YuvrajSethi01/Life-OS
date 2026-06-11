import React from 'react';
import { Calendar, CheckSquare, Target, Timer, BarChart3, X } from 'lucide-react';

/**
 * Sidebar navigation component
 */
const Sidebar = ({ currentView, onViewChange, isOpen, onClose }) => {
    const menuItems = [
        { id: 'today', label: 'Today', icon: Calendar, badge: null },
        { id: 'week', label: 'Weekly Board', icon: CheckSquare, badge: null },
        { id: 'habits', label: 'Habits', icon: Target, badge: null },
        { id: 'focus', label: 'Focus Timer', icon: Timer, badge: null },
    ];

    const handleItemClick = (viewId) => {
        onViewChange(viewId);
        // Close sidebar on mobile after selection
        if (window.innerWidth < 1024) {
            onClose();
        }
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
          fixed lg:sticky top-0 left-0 h-screen bg-white border-r border-gray-200 
          w-64 transform transition-transform duration-300 ease-in-out z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                <div className="flex flex-col h-full">
                    {/* Mobile close button */}
                    <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        >
                            <X size={20} className="text-gray-600" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2">
                        {menuItems.map(item => {
                            const Icon = item.icon;
                            const isActive = currentView === item.id;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => handleItemClick(item.id)}
                                    className={`
                    w-full flex items-center space-x-3 px-4 py-3 rounded-xl
                    transition-all duration-200 group relative
                    ${isActive
                                            ? 'bg-primary-50 text-primary-700 shadow-sm'
                                            : 'text-gray-700 hover:bg-gray-100'
                                        }
                  `}
                                >
                                    <Icon
                                        size={20}
                                        className={isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-gray-700'}
                                    />
                                    <span className="font-medium">{item.label}</span>

                                    {item.badge && (
                                        <span className="ml-auto bg-primary-600 text-white text-xs px-2 py-1 rounded-full">
                                            {item.badge}
                                        </span>
                                    )}

                                    {isActive && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-600 rounded-r-full" />
                                    )}
                                </button>
                            );
                        })}
                    </nav>

                    {/* Footer */}
                    <div className="p-4 border-t border-gray-200">
                        <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl p-4 text-white">
                            <p className="text-sm font-medium mb-1">💡 Pro Tip</p>
                            <p className="text-xs opacity-90">
                                Complete small tasks first to build momentum!
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
