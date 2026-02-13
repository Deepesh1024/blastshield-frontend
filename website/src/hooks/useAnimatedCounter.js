import { useState, useEffect } from 'react';

export default function useAnimatedCounter(end, duration = 1500, start = 0, trigger = true) {
    const [value, setValue] = useState(start);

    useEffect(() => {
        if (!trigger) return;
        let startTime = null;
        let raf;

        const step = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(start + (end - start) * eased));

            if (progress < 1) {
                raf = requestAnimationFrame(step);
            }
        };

        raf = requestAnimationFrame(step);
        return () => cancelAnimationFrame(raf);
    }, [end, duration, start, trigger]);

    return value;
}
