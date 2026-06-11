import React, { useState } from 'react';
import Modal from '../shared/Modal';
import Input from '../shared/Input';
import Button from '../shared/Button';
import { useTasks } from '../../context/TaskContext';
import { getTodayISO } from '../../utils/dateHelpers';

/**
 * Add/Edit Task Modal component
 */
const AddTaskModal = ({ isOpen, onClose, editTask = null }) => {
    const { addTask, updateTask } = useTasks();
    const isEditing = editTask !== null;

    const [formData, setFormData] = useState({
        title: editTask?.title || '',
        date: editTask?.date || getTodayISO(),
        startTime: editTask?.startTime || '09:00',
        endTime: editTask?.endTime || '10:00',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
        // Clear error for this field
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Task title is required';
        }

        if (!formData.startTime) {
            newErrors.startTime = 'Start time is required';
        }

        if (!formData.endTime) {
            newErrors.endTime = 'End time is required';
        }

        if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
            newErrors.endTime = 'End time must be after start time';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        if (isEditing) {
            updateTask(editTask.id, formData);
        } else {
            addTask(formData);
        }

        handleClose();
    };

    const handleClose = () => {
        setFormData({
            title: '',
            date: getTodayISO(),
            startTime: '09:00',
            endTime: '10:00',
        });
        setErrors({});
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title={isEditing ? 'Edit Task' : 'Add New Task'}
            size="md"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Task Title */}
                <Input
                    label="Task Title"
                    name="title"
                    type="text"
                    placeholder="e.g., Morning Study Session"
                    value={formData.title}
                    onChange={handleChange}
                    error={errors.title}
                />

                {/* Date */}
                <Input
                    label="Date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    error={errors.date}
                />

                {/* Time Range */}
                <div className="grid grid-cols-2 gap-4">
                    <Input
                        label="Start Time"
                        name="startTime"
                        type="time"
                        value={formData.startTime}
                        onChange={handleChange}
                        error={errors.startTime}
                    />

                    <Input
                        label="End Time"
                        name="endTime"
                        type="time"
                        value={formData.endTime}
                        onChange={handleChange}
                        error={errors.endTime}
                    />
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
                        {isEditing ? 'Update Task' : 'Add Task'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default AddTaskModal;
