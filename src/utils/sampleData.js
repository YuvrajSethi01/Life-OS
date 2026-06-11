import { getTodayISO } from './dateHelpers';

// Sample data to initialize the app on first load

export const sampleData = {
    tasks: [
        {
            id: 'task-1',
            title: 'Morning Study Session - Data Structures',
            date: getTodayISO(),
            startTime: '08:00',
            endTime: '09:30',
            completed: false,
            boardColumn: 'doing',
            subtasks: [
                { id: 'sub-1-1', title: 'Watch lecture on Binary Trees', completed: true },
                { id: 'sub-1-2', title: 'Take notes', completed: true },
                { id: 'sub-1-3', title: 'Solve 3 practice problems', completed: false },
            ],
        },
        {
            id: 'task-2',
            title: 'Gym Workout',
            date: getTodayISO(),
            startTime: '10:00',
            endTime: '11:00',
            completed: false,
            boardColumn: 'todo',
            subtasks: [
                { id: 'sub-2-1', title: 'Warm up - 10 mins', completed: false },
                { id: 'sub-2-2', title: 'Upper body workout', completed: false },
                { id: 'sub-2-3', title: 'Cool down stretches', completed: false },
            ],
        },
        {
            id: 'task-3',
            title: 'DSA Practice - LeetCode',
            date: getTodayISO(),
            startTime: '14:00',
            endTime: '16:00',
            completed: false,
            boardColumn: 'todo',
            subtasks: [
                { id: 'sub-3-1', title: 'Solve 2 medium problems', completed: false },
                { id: 'sub-3-2', title: 'Review solutions', completed: false },
                { id: 'sub-3-3', title: 'Update progress tracker', completed: false },
            ],
        },
        {
            id: 'task-4',
            title: 'Japanese Language Learning',
            date: getTodayISO(),
            startTime: '18:00',
            endTime: '19:00',
            completed: false,
            boardColumn: 'todo',
            subtasks: [
                { id: 'sub-4-1', title: 'Review Hiragana', completed: false },
                { id: 'sub-4-2', title: 'Learn 10 new words', completed: false },
                { id: 'sub-4-3', title: 'Practice conversation', completed: false },
            ],
        },
        {
            id: 'task-5',
            title: 'AI/ML Project - Neural Networks',
            date: getTodayISO(),
            startTime: '20:00',
            endTime: '21:30',
            completed: false,
            boardColumn: 'todo',
            subtasks: [
                { id: 'sub-5-1', title: 'Read chapter on backpropagation', completed: false },
                { id: 'sub-5-2', title: 'Implement simple network', completed: false },
            ],
        },
    ],

    habits: [
        {
            id: 'habit-1',
            name: '🏃 Morning Exercise',
            streak: 5,
            lastCompletedDate: getTodayISO(),
            completionHistory: [
                { date: getTodayISO(), completed: true },
            ],
        },
        {
            id: 'habit-2',
            name: '💻 Daily Coding',
            streak: 12,
            lastCompletedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0], // Yesterday
            completionHistory: [],
        },
        {
            id: 'habit-3',
            name: '📚 Read for 30 minutes',
            streak: 3,
            lastCompletedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            completionHistory: [],
        },
        {
            id: 'habit-4',
            name: '🧘 Meditation',
            streak: 7,
            lastCompletedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            completionHistory: [],
        },
        {
            id: 'habit-5',
            name: '💧 Drink 8 glasses of water',
            streak: 2,
            lastCompletedDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
            completionHistory: [],
        },
    ],

    sessions: [
        {
            id: 'session-1',
            duration: 1500, // 25 minutes in seconds
            completedAt: new Date().toISOString(),
        },
        {
            id: 'session-2',
            duration: 1500,
            completedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
        },
        {
            id: 'session-3',
            duration: 1500,
            completedAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
        },
    ],
};

/**
 * Generate a unique ID
 * @returns {string} Unique ID
 */
export const generateId = () => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Create a new task object
 * @param {Object} taskData - Task data
 * @returns {Object} Task object
 */
export const createTask = (taskData) => {
    return {
        id: generateId(),
        title: taskData.title || 'New Task',
        date: taskData.date || getTodayISO(),
        startTime: taskData.startTime || '09:00',
        endTime: taskData.endTime || '10:00',
        completed: false,
        boardColumn: 'todo',
        subtasks: [],
        ...taskData,
    };
};

/**
 * Create a new habit object
 * @param {string} name - Habit name
 * @returns {Object} Habit object
 */
export const createHabit = (name) => {
    return {
        id: generateId(),
        name,
        streak: 0,
        lastCompletedDate: null,
        completionHistory: [],
    };
};

/**
 * Create a new subtask object
 * @param {string} title - Subtask title
 * @returns {Object} Subtask object
 */
export const createSubtask = (title) => {
    return {
        id: generateId(),
        title,
        completed: false,
    };
};
