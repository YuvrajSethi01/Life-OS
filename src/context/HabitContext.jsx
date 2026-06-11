import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, saveData, loadData } from '../utils/storage';
import { createHabit } from '../utils/sampleData';
import { getTodayISO, getDaysDifference } from '../utils/dateHelpers';

const HabitContext = createContext();

export const useHabits = () => {
    const context = useContext(HabitContext);
    if (!context) {
        throw new Error('useHabits must be used within HabitProvider');
    }
    return context;
};

export const HabitProvider = ({ children }) => {
    const [habits, setHabits] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load habits from localStorage on mount
    useEffect(() => {
        const savedHabits = loadData(STORAGE_KEYS.HABITS, []);
        setHabits(savedHabits);
        setLoading(false);
    }, []);

    // Save habits to localStorage whenever they change
    useEffect(() => {
        if (!loading) {
            saveData(STORAGE_KEYS.HABITS, habits);
        }
    }, [habits, loading]);

    /**
     * Add a new habit
     */
    const addHabit = (name) => {
        const newHabit = createHabit(name);
        setHabits(prev => [...prev, newHabit]);
        return newHabit;
    };

    /**
     * Delete a habit
     */
    const deleteHabit = (habitId) => {
        setHabits(prev => prev.filter(habit => habit.id !== habitId));
    };

    /**
     * Update habit (general update)
     */
    const updateHabit = (habitId, updates) => {
        setHabits(prev =>
            prev.map(habit =>
                habit.id === habitId ? { ...habit, ...updates } : habit
            )
        );
    };

    /**
     * Calculate streak for a habit
     * If completed today or yesterday, continue/increase streak
     * If gap > 1 day, reset streak
     */
    const calculateStreak = (habit) => {
        const today = getTodayISO();

        if (!habit.lastCompletedDate) {
            return 0;
        }

        const daysSinceCompletion = getDaysDifference(
            new Date(today),
            new Date(habit.lastCompletedDate)
        );

        // Completed today
        if (daysSinceCompletion === 0) {
            return habit.streak;
        }

        // Completed yesterday - streak continues
        if (daysSinceCompletion === 1) {
            return habit.streak;
        }

        // Gap > 1 day - streak broken
        return 0;
    };

    /**
     * Complete a habit for today
     */
    const completeHabit = (habitId) => {
        const today = getTodayISO();

        setHabits(prev =>
            prev.map(habit => {
                if (habit.id !== habitId) return habit;

                // Check if already completed today
                if (habit.lastCompletedDate === today) {
                    return habit; // Already completed, no change
                }

                // Calculate new streak
                const currentStreak = calculateStreak(habit);
                const newStreak = currentStreak + 1;

                // Add to completion history
                const updatedHistory = [
                    ...habit.completionHistory,
                    { date: today, completed: true }
                ];

                return {
                    ...habit,
                    streak: newStreak,
                    lastCompletedDate: today,
                    completionHistory: updatedHistory,
                };
            })
        );
    };

    /**
     * Check if habit is completed today
     */
    const isCompletedToday = (habit) => {
        const today = getTodayISO();
        return habit.lastCompletedDate === today;
    };

    /**
     * Get habit streak status with color
     */
    const getStreakStatus = (streakLength) => {
        if (streakLength === 0) {
            return { color: 'gray', label: 'No streak' };
        } else if (streakLength < 7) {
            return { color: 'blue', label: 'Building momentum' };
        } else if (streakLength < 14) {
            return { color: 'amber', label: 'Strong habit!' };
        } else if (streakLength < 30) {
            return { color: 'orange', label: 'On fire!' };
        } else {
            return { color: 'red', label: 'Legendary!' };
        }
    };

    /**
     * Get completion percentage for last N days
     */
    const getCompletionRate = (habit, days = 7) => {
        if (!habit.completionHistory || habit.completionHistory.length === 0) {
            return 0;
        }

        const recentHistory = habit.completionHistory.slice(-days);
        const completed = recentHistory.filter(h => h.completed).length;
        return Math.round((completed / days) * 100);
    };

    const value = {
        habits,
        loading,
        addHabit,
        deleteHabit,
        updateHabit,
        completeHabit,
        calculateStreak,
        isCompletedToday,
        getStreakStatus,
        getCompletionRate,
    };

    return (
        <HabitContext.Provider value={value}>
            {children}
        </HabitContext.Provider>
    );
};
