import React from 'react';
import { TaskProvider } from './context/TaskContext';
import { HabitProvider } from './context/HabitContext';
import { TimerProvider } from './context/TimerContext';
import Dashboard from './components/layout/Dashboard';
import { initializeStorage } from './utils/storage';
import { sampleData } from './utils/sampleData';
import './index.css';

// Initialize storage with sample data on first load
initializeStorage(sampleData);

function App() {
    return (
        <TaskProvider>
            <HabitProvider>
                <TimerProvider>
                    <Dashboard />
                </TimerProvider>
            </HabitProvider>
        </TaskProvider>
    );
}

export default App;
