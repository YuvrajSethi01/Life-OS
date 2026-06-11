import React, { createContext, useContext, useState, useEffect } from 'react';
import { STORAGE_KEYS, saveData, loadData } from '../utils/storage';
import { createTask, createSubtask, generateId } from '../utils/sampleData';
import { getTodayISO } from '../utils/dateHelpers';

const TaskContext = createContext();

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error('useTasks must be used within TaskProvider');
    }
    return context;
};

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Load tasks from localStorage on mount
    useEffect(() => {
        const savedTasks = loadData(STORAGE_KEYS.TASKS, []);
        setTasks(savedTasks);
        setLoading(false);
    }, []);

    // Save tasks to localStorage whenever they change
    useEffect(() => {
        if (!loading) {
            saveData(STORAGE_KEYS.TASKS, tasks);
        }
    }, [tasks, loading]);

    /**
     * Add a new task
     */
    const addTask = (taskData) => {
        const newTask = createTask(taskData);
        setTasks(prev => [...prev, newTask]);
        return newTask;
    };

    /**
     * Update an existing task
     */
    const updateTask = (taskId, updates) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId ? { ...task, ...updates } : task
            )
        );
    };

    /**
     * Delete a task
     */
    const deleteTask = (taskId) => {
        setTasks(prev => prev.filter(task => task.id !== taskId));
    };

    /**
     * Toggle task completion
     */
    const toggleTask = (taskId) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );
    };

    /**
     * Add subtask to a task
     */
    const addSubtask = (taskId, subtaskTitle) => {
        const newSubtask = createSubtask(subtaskTitle);
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId
                    ? { ...task, subtasks: [...task.subtasks, newSubtask] }
                    : task
            )
        );
    };

    /**
     * Toggle subtask completion
     */
    const toggleSubtask = (taskId, subtaskId) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId
                    ? {
                        ...task,
                        subtasks: task.subtasks.map(sub =>
                            sub.id === subtaskId
                                ? { ...sub, completed: !sub.completed }
                                : sub
                        ),
                    }
                    : task
            )
        );
    };

    /**
     * Delete subtask from a task
     */
    const deleteSubtask = (taskId, subtaskId) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId
                    ? {
                        ...task,
                        subtasks: task.subtasks.filter(sub => sub.id !== subtaskId),
                    }
                    : task
            )
        );
    };

    /**
     * Reorder tasks (for drag and drop)
     */
    const reorderTasks = (startIndex, endIndex) => {
        setTasks(prev => {
            const result = Array.from(prev);
            const [removed] = result.splice(startIndex, 1);
            result.splice(endIndex, 0, removed);
            return result;
        });
    };

    /**
     * Move task to different board column
     */
    const moveTaskToColumn = (taskId, column) => {
        setTasks(prev =>
            prev.map(task =>
                task.id === taskId
                    ? { ...task, boardColumn: column }
                    : task
            )
        );
    };

    /**
     * Get tasks for today
     */
    const getTodayTasks = () => {
        const today = getTodayISO();
        return tasks.filter(task => task.date === today);
    };

    /**
     * Get tasks by board column
     */
    const getTasksByColumn = (column) => {
        return tasks.filter(task => task.boardColumn === column);
    };

    /**
     * Calculate task progress (based on subtasks)
     */
    const getTaskProgress = (task) => {
        if (!task.subtasks || task.subtasks.length === 0) {
            return task.completed ? 100 : 0;
        }
        const completed = task.subtasks.filter(sub => sub.completed).length;
        return Math.round((completed / task.subtasks.length) * 100);
    };

    const value = {
        tasks,
        loading,
        addTask,
        updateTask,
        deleteTask,
        toggleTask,
        addSubtask,
        toggleSubtask,
        deleteSubtask,
        reorderTasks,
        moveTaskToColumn,
        getTodayTasks,
        getTasksByColumn,
        getTaskProgress,
    };

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
};
