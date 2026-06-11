// Motivational quotes and messages for the app

export const MOTIVATION_CATEGORIES = {
    GENERAL: 'general',
    TASK_START: 'task_start',
    TASK_COMPLETE: 'task_complete',
    BREAK: 'break',
    STREAK: 'streak',
    STREAK_WARNING: 'streak_warning',
};

export const motivationQuotes = {
    general: [
        "✨ You're capable of amazing things!",
        "🚀 Small steps lead to big achievements!",
        "💪 Progress, not perfection!",
        "🌟 Today is a fresh start!",
        "🎯 Focus on what matters most!",
        "⚡ Energy flows where attention goes!",
        "🔥 Keep that momentum going!",
        "🌈 Every day is a new opportunity!",
        "💎 You're building something great!",
        "🎨 Make today a masterpiece!",
        "🌱 Growth happens one day at a time!",
        "⭐ Believe in your journey!",
        "🏆 Champions are made daily!",
        "🌊 Go with the flow, stay in focus!",
        "🎪 Life's an adventure - embrace it!",
    ],

    task_start: [
        "💪 Let's crush this task!",
        "🚀 Time to make it happen!",
        "🎯 Lock in and execute!",
        "⚡ You've got this!",
        "🔥 Let's get it done!",
        "🌟 Focus mode activated!",
        "💎 Quality work incoming!",
        "🏃 Ready, set, GO!",
        "🎨 Time to create magic!",
        "⭐ This is your moment!",
        "🌊 Ride the productivity wave!",
        "🎪 Show time! Let's do this!",
    ],

    task_complete: [
        "🎉 Amazing work! Keep it up!",
        "✅ Task crushed! You're on fire!",
        "🏆 Another one down! Great job!",
        "⭐ Excellent! Momentum building!",
        "💪 Boom! That's how it's done!",
        "🚀 Fantastic! Keep the streak alive!",
        "🌟 Brilliant work! What's next?",
        "🎯 Nailed it! You're unstoppable!",
        "💎 Flawless execution! Well done!",
        "🔥 On fire! Keep going!",
        "🌈 Beautiful! You're making progress!",
        "⚡ Lightning speed! Impressive!",
    ],

    break: [
        "☕ Time to recharge! You earned it!",
        "🌸 Take a breath, relax!",
        "🧘 Rest your mind, come back stronger!",
        "🌟 Great work! Now rest up!",
        "💆 Break time! Treat yourself!",
        "🌺 Pause and appreciate your progress!",
        "🍃 Refresh and reset!",
        "🌊 Let your mind wander a bit!",
        "🎵 Enjoy this moment of peace!",
        "☀️ Stretch, hydrate, and relax!",
    ],

    streak: [
        "🔥 {days}-day streak! You're unstoppable!",
        "🏆 {days} days strong! Keep going!",
        "⚡ {days}-day streak! Amazing consistency!",
        "💪 {days} days in a row! Legendary!",
        "🌟 {days}-day streak! You're building discipline!",
        "🚀 {days} days! Momentum is real!",
        "🎯 {days}-day streak! Focus champion!",
        "💎 {days} days of excellence!",
    ],

    streak_warning: [
        "⚠️ Don't break the chain! Keep it going!",
        "🔥 Your streak needs you today!",
        "⏰ Time to maintain that streak!",
        "💪 One more day to keep the streak alive!",
        "🌟 You've come too far to stop now!",
        "🎯 Consistency is key - don't skip today!",
    ],
};

/**
 * Get a random quote from a specific category
 * @param {string} category - Quote category
 * @returns {string} Random motivational quote
 */
export const getRandomQuote = (category = MOTIVATION_CATEGORIES.GENERAL) => {
    const quotes = motivationQuotes[category] || motivationQuotes.general;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
};

/**
 * Get a celebration message based on streak length
 * @param {number} streakLength - Current streak count
 * @returns {string} Contextual celebration message
 */
export const getCelebrationMessage = (streakLength) => {
    const streakQuotes = motivationQuotes.streak;
    const randomIndex = Math.floor(Math.random() * streakQuotes.length);
    const quote = streakQuotes[randomIndex];
    return quote.replace('{days}', streakLength);
};

/**
 * Get励 message based on task completion percentage
 * @param {number} percentage - Completion percentage (0-100)
 * @returns {string} Contextual message
 */
export const getProgressMessage = (percentage) => {
    if (percentage === 0) {
        return "🌱 Every journey begins with a single step!";
    } else if (percentage < 25) {
        return "🚀 Great start! Keep the momentum!";
    } else if (percentage < 50) {
        return "💪 You're making solid progress!";
    } else if (percentage < 75) {
        return "🔥 More than halfway there! Crushing it!";
    } else if (percentage < 100) {
        return "⭐ Almost there! Finish strong!";
    } else {
        return "🎉 100% Complete! You absolutely crushed it!";
    }
};

/**
 * Get time-based greeting
 * @returns {string} Greeting based on time of day
 */
export const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) {
        return "Good morning! ☀️";
    } else if (hour < 17) {
        return "Good afternoon! 🌤️";
    } else if (hour < 21) {
        return "Good evening! 🌆";
    } else {
        return "Good night! 🌙";
    }
};
