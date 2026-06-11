import React, { useEffect, useState } from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import { getNextTask, getTimeUntilTask } from '../../utils/dateHelpers';

/**
 * Next Task Indicator component
 */
const NextTaskIndicator = ({ tasks }) => {
    const [nextTask, setNextTask] = useState(null);
    const [timeUntil, setTimeUntil] = useState('');

    useEffect(() => {
        const updateNextTask = () => {
            const next = getNextTask(tasks);
            setNextTask(next);

            if (next) {
                setTimeUntil(getTimeUntilTask(next.startTime));
            }
        };

        updateNextTask();

        // Update every minute
        const interval = setInterval(updateNextTask, 60000);

        return () => clearInterval(interval);
    }, [tasks]);

    if (!nextTask) {
        return null;
    }

    return (
        <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border-primary-200">
            <div className="flex items-center gap-4">
                <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center animate-pulse-slow">
                        <Clock className="text-white" size={24} />
                    </div>
                </div>

                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <AlertCircle size={16} className="text-primary-600" />
                        <span className="text-sm font-semibold text-primary-700 uppercase tracking-wide">
                            Next Up
                        </span>
                    </div>
                    <h4 className="font-semibold text-gray-900 text-lg">{nextTask.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">
                        {timeUntil}
                    </p>
                </div>

                <div className="hidden sm:block text-right">
                    <div className="text-2xl font-bold text-primary-600">
                        {nextTask.startTime}
                    </div>
                    <div className="text-xs text-gray-500">
                        Start Time
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NextTaskIndicator;
