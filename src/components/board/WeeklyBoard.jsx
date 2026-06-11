import React from 'react';
import { useTasks } from '../../context/TaskContext';
import KanbanColumn from './KanbanColumn';
import Card from '../shared/Card';

/**
 * Weekly Board (Kanban) view component
 */
const WeeklyBoard = () => {
    const { tasks, getTasksByColumn } = useTasks();

    const todoTasks = getTasksByColumn('todo');
    const doingTasks = getTasksByColumn('doing');
    const doneTasks = getTasksByColumn('done');

    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0
        ? Math.round((doneTasks.length / totalTasks) * 100)
        : 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Weekly Board</h1>
                <p className="text-gray-600 mt-1">
                    Organize and track your tasks across the week
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <Card>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-gray-600">{todoTasks.length}</div>
                        <div className="text-xs text-gray-500 mt-1">To Do</div>
                    </div>
                </Card>

                <Card>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-primary-600">{doingTasks.length}</div>
                        <div className="text-xs text-gray-500 mt-1">In Progress</div>
                    </div>
                </Card>

                <Card>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-success-600">{doneTasks.length}</div>
                        <div className="text-xs text-gray-500 mt-1">Completed</div>
                    </div>
                </Card>

                <Card>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-warning-600">{completionRate}%</div>
                        <div className="text-xs text-gray-500 mt-1">Completion Rate</div>
                    </div>
                </Card>
            </div>

            {/* Kanban Board */}
            {totalTasks === 0 ? (
                <Card className="text-center py-12">
                    <div className="text-6xl mb-4">📋</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks yet</h3>
                    <p className="text-gray-600">
                        Go to "Today" view to add tasks and they'll appear here!
                    </p>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <KanbanColumn
                        title="To Do"
                        column="todo"
                        tasks={todoTasks}
                        color="gray"
                    />

                    <KanbanColumn
                        title="Doing"
                        column="doing"
                        tasks={doingTasks}
                        color="primary"
                    />

                    <KanbanColumn
                        title="Done"
                        column="done"
                        tasks={doneTasks}
                        color="success"
                    />
                </div>
            )}

            {/* Tips */}
            <Card className="bg-gradient-to-r from-primary-50 to-purple-50">
                <div className="flex items-center gap-4">
                    <div className="text-4xl">💡</div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">Pro Tip</h3>
                        <p className="text-sm text-gray-700">
                            Drag tasks between columns to update their status. Keep your "Doing" column focused - limit to 2-3 tasks at a time!
                        </p>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default WeeklyBoard;
