import React, { useState } from 'react';
import { Check, Trash2, Flame, TrendingUp } from 'lucide-react';
import { useHabits } from '../../context/HabitContext';
import Card from '../shared/Card';
import Modal from '../shared/Modal';
import Button from '../shared/Button';
import confetti from 'canvas-confetti';
import { getCelebrationMessage } from '../../utils/motivationQuotes';

/**
 * Individual habit card component
 */
const HabitCard = ({ habit }) => {
    const { completeHabit, deleteHabit, isCompletedToday, calculateStreak, getStreakStatus } = useHabits();
    const [showCelebration, setShowCelebration] = useState(false);

    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const completedToday = isCompletedToday(habit);
    const currentStreak = calculateStreak(habit);
    const streakStatus = getStreakStatus(currentStreak);

    const handleComplete = () => {
        if (!completedToday) {
            completeHabit(habit.id);

            // Show celebration
            confetti({
                particleCount: 30,
                spread: 50,
                origin: { y: 0.7 }
            });

            // Show milestone celebration for special streaks
            if (currentStreak + 1 === 7 || currentStreak + 1 === 14 || currentStreak + 1 === 30) {
                setShowCelebration(true);
                setTimeout(() => setShowCelebration(false), 3000);
            }
        }
    };

    const handleDeleteClick = () => {
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = () => {
        deleteHabit(habit.id);
        setIsDeleteModalOpen(false);
    };

    // Get streak color
    const getStreakColor = () => {
        if (currentStreak === 0) return 'text-gray-400';
        if (currentStreak < 7) return 'text-primary-500';
        if (currentStreak < 14) return 'text-warning-500';
        if (currentStreak < 30) return 'text-orange-500';
        return 'text-red-500';
    };

    return (
        <>
            <Card hoverable className="relative">
                {showCelebration && (
                    <div className="absolute inset-0 bg-warning-50 rounded-xl flex items-center justify-center z-10 animate-fade-in">
                        <p className="text-lg font-semibold text-warning-700 px-4 text-center">
                            {getCelebrationMessage(currentStreak + 1)}
                        </p>
                    </div>
                )}

                <div className="flex items-start gap-4">
                    {/* Completion Button */}
                    <button
                        onClick={handleComplete}
                        disabled={completedToday}
                        className={`
            flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center
            transition-all duration-200 text-white
            ${completedToday
                                ? 'bg-success-500 cursor-default'
                                : 'bg-gray-300 hover:bg-success-500 active:scale-95'
                            }
          `}
                    >
                        {completedToday ? (
                            <Check size={24} className="animate-in" />
                        ) : (
                            <div className="w-6 h-6 rounded-full border-2 border-white" />
                        )}
                    </button>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {habit.name}
                        </h3>

                        {/* Streak Display */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex items-center gap-1.5">
                                <Flame className={`${getStreakColor()} ${currentStreak > 0 ? 'flame-flicker' : ''}`} size={20} />
                                <span className={`text-2xl font-bold ${getStreakColor()}`}>
                                    {currentStreak}
                                </span>
                                <span className="text-sm text-gray-500">day streak</span>
                            </div>
                        </div>

                        {/* Status Badge */}
                        {currentStreak > 0 && (
                            <div className={`
              inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium
              ${currentStreak < 7 ? 'bg-primary-100 text-primary-700' :
                                    currentStreak < 14 ? 'bg-warning-100 text-warning-700' :
                                        currentStreak < 30 ? 'bg-orange-100 text-orange-700' :
                                            'bg-red-100 text-red-700'
                                }
            `}>
                                <TrendingUp size={12} />
                                {streakStatus.label}
                            </div>
                        )}

                        {/* Last Completed */}
                        {habit.lastCompletedDate && (
                            <p className="text-xs text-gray-500 mt-2">
                                Last completed: {completedToday ? 'Today' : new Date(habit.lastCompletedDate).toLocaleDateString()}
                            </p>
                        )}
                    </div>

                    {/* Delete Button */}
                    <button
                        onClick={handleDeleteClick}
                        className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete habit"
                    >
                        <Trash2 size={18} />
                    </button>
                </div>
            </Card>

            <Modal
                isOpen={isDeleteModalOpen}
                onClose={() => setIsDeleteModalOpen(false)}
                title="Delete Habit"
                size="sm"
            >
                <div className="space-y-4">
                    <p className="text-gray-600">
                        Are you sure you want to delete <strong>{habit.name}</strong>? This action cannot be undone.
                    </p>
                    <div className="flex justify-end space-x-3">
                        <Button
                            variant="text"
                            onClick={() => setIsDeleteModalOpen(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            className="bg-red-600 text-white hover:bg-red-700"
                            onClick={confirmDelete}
                        >
                            Delete
                        </Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default HabitCard;
