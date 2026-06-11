import { format, isToday, isTomorrow, differenceInDays, startOfWeek, addDays, parseISO } from 'date-fns';

/**
 * Format time to human-readable format
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted time (e.g., "2:30 PM")
 */
export const formatTime = (date) => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'h:mm a');
};

/**
 * Format date to human-readable format
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Formatted date (e.g., "Feb 3, 2026")
 */
export const formatDate = (date) => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return format(dateObj, 'MMM d, yyyy');
};

/**
 * Format date for display (Today, Tomorrow, or date)
 * @param {Date|string} date - Date object or ISO string
 * @returns {string} Display date
 */
export const formatDisplayDate = (date) => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;

    if (isToday(dateObj)) {
        return 'Today';
    } else if (isTomorrow(dateObj)) {
        return 'Tomorrow';
    }

    return formatDate(dateObj);
};

/**
 * Check if date is today
 * @param {Date|string} date - Date object or ISO string
 * @returns {boolean}
 */
export const isTodayDate = (date) => {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isToday(dateObj);
};

/**
 * Get days difference between two dates
 * @param {Date|string} date1 - First date
 * @param {Date|string} date2 - Second date
 * @returns {number} Days difference
 */
export const getDaysDifference = (date1, date2) => {
    const d1 = typeof date1 === 'string' ? parseISO(date1) : date1;
    const d2 = typeof date2 === 'string' ? parseISO(date2) : date2;
    return differenceInDays(d1, d2);
};

/**
 * Get array of dates for current week
 * @returns {Date[]} Array of 7 dates starting from Sunday
 */
export const getWeekDates = () => {
    const today = new Date();
    const start = startOfWeek(today);
    return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

/**
 * Get current date as ISO string (YYYY-MM-DD)
 * @returns {string} ISO date string
 */
export const getTodayISO = () => {
    return format(new Date(), 'yyyy-MM-dd');
};

/**
 * Parse time string to minutes
 * @param {string} timeString - Time in HH:mm format
 * @returns {number} Total minutes
 */
export const timeToMinutes = (timeString) => {
    const [hours, minutes] = timeString.split(':').map(Number);
    return hours * 60 + minutes;
};

/**
 * Get next upcoming task from a list of tasks
 * @param {Array} tasks - Array of task objects with startTime
 * @returns {Object|null} Next task or null
 */
export const getNextTask = (tasks) => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();

    const todayTasks = tasks
        .filter(task => !task.completed && isTodayDate(task.date))
        .map(task => ({
            ...task,
            startMinutes: timeToMinutes(task.startTime),
        }))
        .filter(task => task.startMinutes >= currentMinutes)
        .sort((a, b) => a.startMinutes - b.startMinutes);

    return todayTasks.length > 0 ? todayTasks[0] : null;
};

/**
 * Get time until a specific task starts
 * @param {string} startTime - Task start time in HH:mm format
 * @returns {string} Human-readable time difference
 */
export const getTimeUntilTask = (startTime) => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const taskMinutes = timeToMinutes(startTime);
    const diff = taskMinutes - currentMinutes;

    if (diff < 0) {
        return 'Started';
    } else if (diff === 0) {
        return 'Starting now';
    } else if (diff < 60) {
        return `Starts in ${diff} min`;
    } else {
        const hours = Math.floor(diff / 60);
        const mins = diff % 60;
        return `Starts in ${hours}h ${mins}m`;
    }
};

/**
 * Check if a time is in the past today
 * @param {string} timeString - Time in HH:mm format
 * @returns {boolean}
 */
export const isTimePast = (timeString) => {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    const taskMinutes = timeToMinutes(timeString);
    return taskMinutes < currentMinutes;
};

/**
 * Format duration in seconds to MM:SS
 * @param {number} seconds - Duration in seconds
 * @returns {string} Formatted duration
 */
export const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};
