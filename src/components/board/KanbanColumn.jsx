import React from 'react';
import { useTasks } from '../../context/TaskContext';
import { formatTime } from '../../utils/dateHelpers';
import { Clock, ChevronRight } from 'lucide-react';

/**
 * Kanban Column component
 */
const KanbanColumn = ({ title, column, tasks, color }) => {
    const { moveTaskToColumn, getTaskProgress } = useTasks();

    const colorClasses = {
        gray: {
            bg: 'bg-gray-50',
            border: 'border-gray-200',
            title: 'text-gray-700',
            badge: 'bg-gray-200 text-gray-700',
        },
        primary: {
            bg: 'bg-primary-50',
            border: 'border-primary-200',
            title: 'text-primary-700',
            badge: 'bg-primary-200 text-primary-700',
        },
        success: {
            bg: 'bg-success-50',
            border: 'border-success-200',
            title: 'text-success-700',
            badge: 'bg-success-200 text-success-700',
        },
    };

    const colors = colorClasses[color] || colorClasses.gray;

    const handleMoveTask = (taskId, targetColumn) => {
        if (targetColumn !== column) {
            moveTaskToColumn(taskId, targetColumn);
        }
    };

    return (
        <div className={`${colors.bg} ${colors.border} border-2 rounded-xl p-4 min-h-[400px]`}>
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className={`font-bold text-lg ${colors.title}`}>{title}</h3>
                <span className={`${colors.badge} px-2.5 py-1 rounded-full text-sm font-semibold`}>
                    {tasks.length}
                </span>
            </div>

            {/* Task Cards */}
            <div className="space-y-3">
                {tasks.length === 0 ? (
                    <div className="text-center py-8 text-gray-400 text-sm">
                        No tasks here
                    </div>
                ) : (
                    tasks.map(task => {
                        const progress = getTaskProgress(task);

                        return (
                            <div
                                key={task.id}
                                className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-all cursor-move border border-gray-200"
                            >
                                {/* Task Title */}
                                <h4 className={`font-semibold text-gray-900 mb-2 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                                    {task.title}
                                </h4>

                                {/* Time */}
                                <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                                    <Clock size={12} />
                                    <span>{task.startTime} - {task.endTime}</span>
                                </div>

                                {/* Progress Bar */}
                                {task.subtasks && task.subtasks.length > 0 && (
                                    <div className="mb-3">
                                        <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                                            <span>{task.subtasks.filter(s => s.completed).length}/{task.subtasks.length} subtasks</span>
                                            <span>{progress}%</span>
                                        </div>
                                        <div className="progress-bar h-1.5">
                                            <div
                                                className="progress-bar-fill"
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Move Buttons */}
                                <div className="flex gap-2 mt-3">
                                    {column !== 'todo' && (
                                        <button
                                            onClick={() => handleMoveTask(task.id, column === 'done' ? 'doing' : 'todo')}
                                            className="flex-1 text-xs px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors font-medium"
                                        >
                                            ← {column === 'done' ? 'Doing' : 'To Do'}
                                        </button>
                                    )}

                                    {column !== 'done' && (
                                        <button
                                            onClick={() => handleMoveTask(task.id, column === 'todo' ? 'doing' : 'done')}
                                            className="flex-1 text-xs px-3 py-1.5 bg-primary-100 hover:bg-primary-200 text-primary-700 rounded-md transition-colors font-medium"
                                        >
                                            {column === 'todo' ? 'Doing' : 'Done'} →
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default KanbanColumn;
