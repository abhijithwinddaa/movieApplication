import React, { useEffect, useState } from "react";

import "./DarkMode.css";
import Sun from "../../assets/Sun.svg?react";
import Moon from "../../assets/Moon.svg?react";

const DarkMode = () => {
    const [isDark, setIsDark] = useState(true);

    const setDarkTheme = () => {
        document.querySelector('body')?.setAttribute('data-theme', 'dark');
        localStorage.setItem('selectedTheme', 'dark');
    };

    const setLightTheme = () => {
        document.querySelector('body')?.setAttribute('data-theme', 'light');
        localStorage.setItem('selectedTheme', 'light');
    };

    useEffect(() => {
        const saved = localStorage.getItem('selectedTheme');
        const shouldUseDark = saved ? saved === 'dark' : true;
        setIsDark(shouldUseDark);
        if (shouldUseDark) {
            setDarkTheme();
        } else {
            setLightTheme();
        }
    }, []);

    const toggleTheme = (e) => {
        const nextIsDark = e.target.checked;
        setIsDark(nextIsDark);
        if (nextIsDark) {
            setDarkTheme();
        } else {
            setLightTheme();
        }
    };


    return (
        <div className='dark_mode'>
            <input
                className='dark_mode_input'
                type='checkbox'
                id='darkmode-toggle'
                onChange={toggleTheme}
                checked={isDark}
            />
            <label className='dark_mode_label' htmlFor='darkmode-toggle'>
                <Sun className="sun" />
                <Moon className="moon" />
            </label>
        </div>
    );
};

export default DarkMode;
