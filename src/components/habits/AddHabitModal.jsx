import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Input from '../shared/Input';
import Button from '../shared/Button';
import { useHabits } from '../../context/HabitContext';

/**
 * Add Habit Modal component
 */
const AddHabitModal = ({ isOpen, onClose }) => {
    const { addHabit } = useHabits();
    const [habitName, setHabitName] = useState('');
    const [error, setError] = useState('');

    // Suggested habit emojis
    const emojiSuggestions = ['🏃', '💻', '📚', '🧘', '💧', '🎯', '🎨', '🌱', '✍️', '🎵'];

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!habitName.trim()) {
            setError('Habit name is required');
            return;
        }

        addHabit(habitName.trim());
        handleClose();
    };

    const handleClose = () => {
        setHabitName('');
        setError('');
        onClose();
    };

    const handleEmojiClick = (emoji) => {
        setHabitName(prevName => {
            // If name doesn't start with an emoji, prepend it
            if (!prevName || prevName[0].match(/[a-zA-Z]/)) {
                return `${emoji} ${prevName}`;
            }
            // Replace existing emoji
            return `${emoji} ${prevName.substring(prevName.indexOf(' ') + 1)}`;
        });
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title="Add New Habit"
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Emoji Suggestions */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Add an emoji (optional)
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {emojiSuggestions.map(emoji => (
                            <button
                                key={emoji}
                                type="button"
                                onClick={() => handleEmojiClick(emoji)}
                                className="w-10 h-10 flex items-center justify-center text-2xl hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                {emoji}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Habit Name */}
                <Input
                    label="Habit Name"
                    type="text"
                    placeholder="e.g., 🏃 Morning Exercise"
                    value={habitName}
                    onChange={(e) => {
                        setHabitName(e.target.value);
                        setError('');
                    }}
                    error={error}
                    autoFocus
                />

                {/* Suggestions */}
                <div className="bg-primary-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-primary-900 mb-2">💡 Tips for success:</h4>
                    <ul className="text-xs text-primary-800 space-y-1">
                        <li>• Start small - make it easy to complete daily</li>
                        <li>• Be specific - "Exercise 20 min" vs "Exercise"</li>
                        <li>• Track regularly to build momentum</li>
                    </ul>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={handleClose}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                    >
                        Add Habit
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default AddHabitModal;
