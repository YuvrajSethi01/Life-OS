import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { STORAGE_KEYS, saveData, loadData } from '../utils/storage';
import { generateId } from '../utils/sampleData';

const TimerContext = createContext();

export const useTimer = () => {
    const context = useContext(TimerContext);
    if (!context) {
        throw new Error('useTimer must be used within TimerProvider');
    }
    return context;
};

const WORK_DURATION = 25 * 60; // 25 minutes in seconds
const BREAK_DURATION = 5 * 60; // 5 minutes in seconds

export const TimerProvider = ({ children }) => {
    const [timeLeft, setTimeLeft] = useState(WORK_DURATION);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState('work'); // 'work' or 'break'
    const [sessionsCompleted, setSessionsCompleted] = useState(0);
    const intervalRef = useRef(null);

    // Load sessions from localStorage
    useEffect(() => {
        const sessions = loadData(STORAGE_KEYS.SESSIONS, []);

        // Count sessions completed today
        const today = new Date().toDateString();
        const todaySessions = sessions.filter(session => {
            const sessionDate = new Date(session.completedAt).toDateString();
            return sessionDate === today;
        });

        setSessionsCompleted(todaySessions.length);
    }, []);

    /**
     * Start the timer
     */
    const startTimer = () => {
        setIsRunning(true);
    };

    /**
     * Pause the timer
     */
    const pauseTimer = () => {
        setIsRunning(false);
    };

    /**
     * Reset timer to initial duration
     */
    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(mode === 'work' ? WORK_DURATION : BREAK_DURATION);
    };

    /**
     * Switch between work and break modes
     */
    const switchMode = (newMode) => {
        setMode(newMode);
        setIsRunning(false);
        setTimeLeft(newMode === 'work' ? WORK_DURATION : BREAK_DURATION);
    };

    /**
     * Save completed session to localStorage
     */
    const saveSession = () => {
        const sessions = loadData(STORAGE_KEYS.SESSIONS, []);
        const newSession = {
            id: generateId(),
            duration: WORK_DURATION,
            completedAt: new Date().toISOString(),
        };

        saveData(STORAGE_KEYS.SESSIONS, [...sessions, newSession]);
        setSessionsCompleted(prev => prev + 1);
    };

    /**
     * Handle timer completion
     */
    const handleTimerComplete = () => {
        setIsRunning(false);

        if (mode === 'work') {
            // Work session completed
            saveSession();

            // Play completion sound (if available)
            playCompletionSound();

            // Switch to break mode
            setMode('break');
            setTimeLeft(BREAK_DURATION);
        } else {
            // Break completed
            playCompletionSound();

            // Switch back to work mode
            setMode('work');
            setTimeLeft(WORK_DURATION);
        }
    };

    /**
     * Play completion sound
     */
    const playCompletionSound = () => {
        try {
            // Create a simple beep sound using Web Audio API
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.value = 800;
            oscillator.type = 'sine';

            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
        } catch (error) {
            console.log('Audio playback not supported');
        }
    };

    /**
     * Timer countdown effect
     */
    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        handleTimerComplete();
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, timeLeft]);

    /**
     * Get progress percentage
     */
    const getProgress = () => {
        const total = mode === 'work' ? WORK_DURATION : BREAK_DURATION;
        return ((total - timeLeft) / total) * 100;
    };

    const value = {
        timeLeft,
        isRunning,
        mode,
        sessionsCompleted,
        startTimer,
        pauseTimer,
        resetTimer,
        switchMode,
        getProgress,
        WORK_DURATION,
        BREAK_DURATION,
    };

    return (
        <TimerContext.Provider value={value}>
            {children}
        </TimerContext.Provider>
    );
};
