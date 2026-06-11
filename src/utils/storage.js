// Utility functions for localStorage operations

const STORAGE_KEYS = {
    TASKS: 'lifeos_tasks',
    HABITS: 'lifeos_habits',
    SESSIONS: 'lifeos_sessions',
    BOARD: 'lifeos_board',
    USER: 'lifeos_user',
};

/**
 * Save data to localStorage
 * @param {string} key - Storage key
 * @param {any} value - Data to store (will be JSON stringified)
 */
export const saveData = (key, value) => {
    try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
};

/**
 * Load data from localStorage
 * @param {string} key - Storage key
 * @param {any} defaultValue - Default value if key doesn't exist
 * @returns {any} Parsed data or default value
 */
export const loadData = (key, defaultValue = null) => {
    try {
        const serialized = localStorage.getItem(key);
        if (serialized === null) {
            return defaultValue;
        }
        return JSON.parse(serialized);
    } catch (error) {
        console.error('Error loading from localStorage:', error);
        return defaultValue;
    }
};

/**
 * Remove data from localStorage
 * @param {string} key - Storage key
 */
export const clearData = (key) => {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error clearing localStorage:', error);
        return false;
    }
};

/**
 * Clear all LifeOS data
 */
export const clearAllData = () => {
    Object.values(STORAGE_KEYS).forEach(key => {
        clearData(key);
    });
};

/**
 * Check if storage has been initialized
 */
export const isStorageInitialized = () => {
    return localStorage.getItem(STORAGE_KEYS.USER) !== null;
};

/**
 * Initialize storage with sample data on first load
 */
export const initializeStorage = (sampleData) => {
    if (!isStorageInitialized()) {
        saveData(STORAGE_KEYS.USER, { name: 'User', initialized: true });

        if (sampleData.tasks) {
            saveData(STORAGE_KEYS.TASKS, sampleData.tasks);
        }

        if (sampleData.habits) {
            saveData(STORAGE_KEYS.HABITS, sampleData.habits);
        }

        if (sampleData.sessions) {
            saveData(STORAGE_KEYS.SESSIONS, sampleData.sessions);
        }

        console.log('✨ Storage initialized with sample data');
    }
};

export { STORAGE_KEYS };
