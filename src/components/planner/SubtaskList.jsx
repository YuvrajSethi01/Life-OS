import React, { useState } from 'react';
import { Plus, X, Check } from 'lucide-react';
import { useTasks } from '../../context/TaskContext';
import Input from '../shared/Input';
import Button from '../shared/Button';

/**
 * Subtask list component
 */
const SubtaskList = ({ taskId, subtasks }) => {
    const { toggleSubtask, addSubtask, deleteSubtask } = useTasks();
    const [newSubtaskTitle, setNewSubtaskTitle] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAddSubtask = () => {
        if (newSubtaskTitle.trim()) {
            addSubtask(taskId, newSubtaskTitle.trim());
            setNewSubtaskTitle('');
            setIsAdding(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAddSubtask();
        } else if (e.key === 'Escape') {
            setIsAdding(false);
            setNewSubtaskTitle('');
        }
    };

    return (
        <div className="space-y-2">
            {/* Subtask List */}
            {subtasks.map(subtask => (
                <div
                    key={subtask.id}
                    className="flex items-center gap-3 group"
                >
                    {/* Checkbox */}
                    <button
                        onClick={() => toggleSubtask(taskId, subtask.id)}
                        className={`
              flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center
              transition-all duration-200
              ${subtask.completed
                                ? 'bg-primary-500 border-primary-500'
                                : 'border-gray-300 hover:border-primary-400'
                            }
            `}
                    >
                        {subtask.completed && <Check size={12} className="text-white" />}
                    </button>

                    {/* Title */}
                    <span className={`flex-1 text-sm ${subtask.completed ? 'line-through text-gray-500' : 'text-gray-700'}`}>
                        {subtask.title}
                    </span>

                    {/* Delete button */}
                    <button
                        onClick={() => deleteSubtask(taskId, subtask.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-600 transition-all"
                        title="Delete subtask"
                    >
                        <X size={14} />
                    </button>
                </div>
            ))}

            {/* Add Subtask */}
            {isAdding ? (
                <div className="flex items-center gap-2 mt-3">
                    <Input
                        type="text"
                        placeholder="Enter subtask..."
                        value={newSubtaskTitle}
                        onChange={(e) => setNewSubtaskTitle(e.target.value)}
                        onKeyDown={handleKeyPress}
                        className="text-sm"
                        autoFocus
                    />
                    <Button
                        size="sm"
                        variant="primary"
                        onClick={handleAddSubtask}
                        disabled={!newSubtaskTitle.trim()}
                    >
                        Add
                    </Button>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                            setIsAdding(false);
                            setNewSubtaskTitle('');
                        }}
                    >
                        Cancel
                    </Button>
                </div>
            ) : (
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium mt-2"
                >
                    <Plus size={16} />
                    Add Subtask
                </button>
            )}
        </div>
    );
};

export default SubtaskList;
