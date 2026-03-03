import { useEffect, useState } from 'react';
import imgsun from '../../assets/images/icon/sun.png'
import imgmoon from '../../assets/images/icon/moon.png'

const LIGHT = "is_light"
const DARK = "is_dark"

const DarkMode = () => {
    // SSR guard: do nothing on the server where document/localStorage don't exist
    if (typeof document === 'undefined') return null

    const [isDark, setIsDark] = useState<boolean>(() => {
        if (typeof localStorage === 'undefined') return true
        const stored = localStorage.getItem("theme")
        return stored !== LIGHT
    })

    useEffect(() => {
        const body = document.body
        body.classList.remove(LIGHT, DARK)
        body.classList.add(isDark ? DARK : LIGHT)
        localStorage.setItem("theme", isDark ? DARK : LIGHT)
    }, [isDark])

    return (
        <button
            className='mode-switch'
            onClick={() => setIsDark(prev => !prev)}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
            <img src={isDark ? imgsun : imgmoon} alt={isDark ? "Light mode" : "Dark mode"} />
        </button>
    );
}

export default DarkMode;
