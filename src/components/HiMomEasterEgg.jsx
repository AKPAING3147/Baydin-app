"use client";
import React, { useState, useEffect } from 'react';

export default function HiMomEasterEgg() {
    const [show, setShow] = useState(false);
    const [keys, setKeys] = useState([]);
    const secretCode = ['h', 'i', 'm', 'o', 'm']; // Type "himom"

    useEffect(() => {
        const handleKeyPress = (e) => {
            const newKeys = [...keys, e.key.toLowerCase()].slice(-5);
            setKeys(newKeys);

            // Check if the last 5 keys match the secret code
            if (newKeys.join('') === secretCode.join('')) {
                setShow(true);
                // Hide after 3 seconds
                setTimeout(() => setShow(false), 3000);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [keys]);

    if (!show) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
            <h1 className="text-6xl font-bold text-black dark:text-white">
                Hi Mom
            </h1>
        </div>
    );
}
