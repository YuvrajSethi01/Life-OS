import React from 'react';

/**
 * Reusable Card component
 * @param {Object} props
 * @param {React.ReactNode} props.children - Card content
 * @param {string} props.className - Additional classes
 * @param {boolean} props.hoverable - Add hover effect
 */
const Card = ({ children, className = '', hoverable = false, ...props }) => {
    const hoverClass = hoverable ? 'hover:shadow-card-hover cursor-pointer' : '';

    return (
        <div
            className={`card ${hoverClass} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
