import React from 'react';
import { Play, Pause, RotateCcw, Coffee, Zap } from 'lucide-react';
import { useTimer } from '../../context/TimerContext';
import Button from '../shared/Button';
import Card from '../shared/Card';
import { formatDuration } from '../../utils/dateHelpers';
import { getRandomQuote, MOTIVATION_CATEGORIES } from '../../utils/motivationQuotes';

/**
 * Pomodoro Timer component
 */
const PomodoroTimer = () => {
    const {
        timeLeft,
        isRunning,
        mode,
        sessionsCompleted,
        startTimer,
        pauseTimer,
        resetTimer,
        switchMode,
        getProgress,
    } = useTimer();

    const progress = getProgress();
    const circumference = 2 * Math.PI * 120; // radius = 120
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Focus Timer</h1>
                <p className="text-gray-600">
                    {mode === 'work'
                        ? '🎯 Time to focus and get things done!'
                        : '☕ Take a break, you earned it!'
                    }
                </p>
            </div>

            {/* Sessions Counter */}
            <Card className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <Zap className="text-warning-500" size={20} />
                    <span className="text-sm font-medium text-gray-600">Sessions Completed Today</span>
                </div>
                <div className="text-4xl font-bold text-primary-600">{sessionsCompleted}</div>
            </Card>

            {/* Timer Circle */}
            <Card className="bg-gradient-to-br from-gray-50 to-white">
                <div className="flex flex-col items-center py-8">
                    {/* Mode Indicator */}
                    <div className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6
            ${mode === 'work'
                            ? 'bg-primary-100 text-primary-700'
                            : 'bg-success-100 text-success-700'
                        }
          `}>
                        {mode === 'work' ? (
                            <>
                                <Zap size={16} />
                                <span className="font-semibold">Focus Time</span>
                            </>
                        ) : (
                            <>
                                <Coffee size={16} />
                                <span className="font-semibold">Break Time</span>
                            </>
                        )}
                    </div>

                    {/* Circular Progress */}
                    <div className="relative">
                        <svg className="transform -rotate-90" width="280" height="280">
                            {/* Background circle */}
                            <circle
                                cx="140"
                                cy="140"
                                r="120"
                                stroke="#E5E7EB"
                                strokeWidth="12"
                                fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="140"
                                cy="140"
                                r="120"
                                stroke={mode === 'work' ? '#3B82F6' : '#10B981'}
                                strokeWidth="12"
                                fill="none"
                                strokeDasharray={circumference}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-linear"
                            />
                        </svg>

                        {/* Time Display */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-6xl font-bold text-gray-900 mb-2">
                                    {formatDuration(timeLeft)}
                                </div>
                                <div className="text-sm text-gray-500">
                                    {isRunning ? 'In Progress' : 'Paused'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4 mt-8">
                        {!isRunning ? (
                            <Button
                                variant="primary"
                                size="lg"
                                onClick={startTimer}
                                className="px-8"
                            >
                                <Play size={20} className="mr-2" />
                                Start
                            </Button>
                        ) : (
                            <Button
                                variant="secondary"
                                size="lg"
                                onClick={pauseTimer}
                                className="px-8"
                            >
                                <Pause size={20} className="mr-2" />
                                Pause
                            </Button>
                        )}

                        <Button
                            variant="ghost"
                            size="lg"
                            onClick={resetTimer}
                            disabled={timeLeft === (mode === 'work' ? 25 * 60 : 5 * 60) && !isRunning}
                        >
                            <RotateCcw size={20} className="mr-2" />
                            Reset
                        </Button>
                    </div>

                    {/* Mode Switch */}
                    <div className="flex items-center gap-3 mt-6">
                        <button
                            onClick={() => switchMode('work')}
                            className={`
                px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'work'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }
              `}
                        >
                            25 min Work
                        </button>
                        <button
                            onClick={() => switchMode('break')}
                            className={`
                px-4 py-2 rounded-lg font-medium transition-all
                ${mode === 'break'
                                    ? 'bg-success-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }
              `}
                        >
                            5 min Break
                        </button>
                    </div>
                </div>
            </Card>

            {/* Motivational Message */}
            <Card className="text-center bg-gradient-to-r from-primary-50 to-purple-50">
                <p className="text-primary-700 font-medium">
                    {mode === 'work'
                        ? getRandomQuote(MOTIVATION_CATEGORIES.TASK_START)
                        : getRandomQuote(MOTIVATION_CATEGORIES.BREAK)
                    }
                </p>
            </Card>

            {/* Tips */}
            <Card>
                <h3 className="font-semibold text-gray-900 mb-3">💡 Pomodoro Tips</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Focus on ONE task during work sessions</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Take breaks seriously - stand up, stretch, hydrate</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>After 4 sessions, take a longer 15-30 min break</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span>✓</span>
                        <span>Eliminate distractions before starting</span>
                    </li>
                </ul>
            </Card>
        </div>
    );
};

export default PomodoroTimer;
