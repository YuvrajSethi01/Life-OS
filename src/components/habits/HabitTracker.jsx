import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import HabitCard from './HabitCard';
import AddHabitModal from './AddHabitModal';
import Button from '../shared/Button';
import Card from '../shared/Card';

/**
 * Habit Tracker view component
 */
const HabitTracker = () => {
    const { habits } = useHabits();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    // Calculate stats
    const totalHabits = habits.length;
    const completedToday = habits.filter(h => {
        const today = new Date().toISOString().split('T')[0];
        return h.lastCompletedDate === today;
    }).length;

    const totalStreaks = habits.reduce((sum, h) => sum + h.streak, 0);
    const longestStreak = habits.length > 0
        ? Math.max(...habits.map(h => h.streak))
        : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Habit Tracker</h1>
                    <p className="text-gray-600 mt-1">
                        Build consistency, one day at a time
                    </p>
                </div>

                <Button
                    variant="primary"
                    size="md"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center space-x-2"
                >
                    <Plus size={20} />
                    <span>Add Habit</span>
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Card>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary-600">{completedToday}/{totalHabits}</div>
                        <div className="text-sm text-gray-600 mt-1">Completed Today</div>
                    </div>
                </Card>

                <Card>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-success-600">{totalStreaks}</div>
                        <div className="text-sm text-gray-600 mt-1">Total Streak Days</div>
                    </div>
                </Card>

                <Card>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-warning-600">{longestStreak}</div>
                        <div className="text-sm text-gray-600 mt-1">Longest Streak</div>
                    </div>
                </Card>
            </div>

            {/* Habits Grid */}
            {habits.length === 0 ? (
                <Card className="text-center py-12">
                    <div className="text-6xl mb-4">🎯</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No habits yet</h3>
                    <p className="text-gray-600 mb-6">
                        Start building positive habits today!
                    </p>
                    <Button
                        variant="primary"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <Plus size={20} className="mr-2" />
                        Add Your First Habit
                    </Button>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {habits.map(habit => (
                        <HabitCard key={habit.id} habit={habit} />
                    ))}
                </div>
            )}

            {/* Motivation */}
            <Card className="bg-gradient-to-r from-primary-50 to-purple-50">
                <div className="flex items-center gap-4">
                    <div className="text-4xl">🔥</div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">Keep the Streak Alive!</h3>
                        <p className="text-sm text-gray-700">
                            Consistency is more important than intensity. Show up every day, even if it's just for a minute.
                        </p>
                    </div>
                </div>
            </Card>

            {/* Add Habit Modal */}
            <AddHabitModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
};

export default HabitTracker;
