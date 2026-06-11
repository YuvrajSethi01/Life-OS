import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import TaskCard from './TaskCard';
import NextTaskIndicator from './NextTaskIndicator';
import AddTaskModal from './AddTaskModal';
import { getTodayISO } from '../../utils/dateHelpers';
import Button from '../shared/Button';

/**
 * Daily Planner view component
 */
const DailyPlanner = () => {
    const { tasks, getTodayTasks } = useTasks();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const todayTasks = getTodayTasks().sort((a, b) => {
        const timeA = a.startTime.split(':').map(Number);
        const timeB = b.startTime.split(':').map(Number);
        return (timeA[0] * 60 + timeA[1]) - (timeB[0] * 60 + timeB[1]);
    });

    const completedCount = todayTasks.filter(t => t.completed).length;
    const totalCount = todayTasks.length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Today's Schedule</h1>
                    <p className="text-gray-600 mt-1">
                        {completedCount} of {totalCount} tasks completed ({progress}%)
                    </p>
                </div>

                <Button
                    variant="primary"
                    size="md"
                    onClick={() => setIsAddModalOpen(true)}
                    className="flex items-center space-x-2"
                >
                    <Plus size={20} />
                    <span>Add Task</span>
                </Button>
            </div>

            {/* Progress Bar */}
            {totalCount > 0 && (
                <div className="card">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Daily Progress</span>
                        <span className="text-sm font-bold text-primary-600">{progress}%</span>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-bar-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            )}

            {/* Next Task Indicator */}
            <NextTaskIndicator tasks={todayTasks} />

            {/* Task List */}
            {todayTasks.length === 0 ? (
                <div className="card text-center py-12">
                    <div className="text-6xl mb-4">📅</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks scheduled for today</h3>
                    <p className="text-gray-600 mb-6">
                        Start planning your day by adding your first task!
                    </p>
                    <Button
                        variant="primary"
                        onClick={() => setIsAddModalOpen(true)}
                    >
                        <Plus size={20} className="mr-2" />
                        Add Your First Task
                    </Button>
                </div>
            ) : (
                <div className="space-y-3">
                    {todayTasks.map((task, index) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            index={index}
                        />
                    ))}
                </div>
            )}

            {/* Add Task Modal */}
            <AddTaskModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
            />
        </div>
    );
};

export default DailyPlanner;
