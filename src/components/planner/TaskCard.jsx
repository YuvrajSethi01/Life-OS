import React, { useState } from 'react';
import { Clock, ChevronDown, ChevronUp, Edit2, Trash2, Check } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import SubtaskList from './SubtaskList';
import Card from '../shared/Card';
import { formatTime, formatDuration } from '../../utils/dateHelpers';
import confetti from 'canvas-confetti';
import { getRandomQuote, MOTIVATION_CATEGORIES } from '../../utils/motivationQuotes';

/**
 * Individual task card component
 */
const TaskCard = ({ task, index }) => {
    const { toggleTask, deleteTask, getTaskProgress } = useTasks();
    const [isExpanded, setIsExpanded] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);

    const progress = getTaskProgress(task);
    const hasSubtasks = task.subtasks && task.subtasks.length > 0;

    const handleToggleComplete = () => {
        if (!task.completed) {
            // Show celebration when completing task
            confetti({
                particleCount: 50,
                spread: 60,
                origin: { y: 0.7 }
            });
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 3000);
        }
        toggleTask(task.id);
    };

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(task.id);
        }
    };

    return (
        <Card hoverable className={`relative ${task.completed ? 'opacity-75' : ''}`}>
            {showCelebration && (
                <div className="absolute inset-0 bg-success-50 rounded-xl flex items-center justify-center z-10 animate-fade-in">
                    <p className="text-lg font-semibold text-success-700">
                        {getRandomQuote(MOTIVATION_CATEGORIES.TASK_COMPLETE)}
                    </p>
                </div>
            )}

            <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                    onClick={handleToggleComplete}
                    className={`
            flex-shrink-0 w-6 h-6 rounded-lg border-2 flex items-center justify-center
            transition-all duration-200 mt-1
            ${task.completed
                            ? 'bg-success-500 border-success-500'
                            : 'border-gray-300 hover:border-primary-500'
                        }
          `}
                >
                    {task.completed && <Check size={16} className="text-white" />}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    {/* Time and Title */}
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <Clock size={14} className="text-gray-400" />
                                <span className="text-sm font-medium text-gray-600">
                                    {task.startTime} - {task.endTime}
                                </span>
                            </div>
                            <h3 className={`text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                                {task.title}
                            </h3>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2">
                            <button
                                onClick={handleDelete}
                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete task"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Progress Bar (if has subtasks) */}
                    {hasSubtasks && (
                        <div className="mt-3">
                            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                <span>Progress</span>
                                <span className="font-medium">{progress}%</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Expand/Collapse Button */}
                    {hasSubtasks && (
                        <button
                            onClick={() => setIsExpanded(!isExpanded)}
                            className="mt-3 flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
                        >
                            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            {isExpanded ? 'Hide' : 'Show'} subtasks ({task.subtasks.length})
                        </button>
                    )}

                    {/* Subtasks */}
                    {hasSubtasks && isExpanded && (
                        <div className="mt-4 pl-4 border-l-2 border-gray-200">
                            <SubtaskList taskId={task.id} subtasks={task.subtasks} />
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
};

export default TaskCard;
