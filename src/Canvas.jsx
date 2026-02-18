import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import canvasImages from './canvasImages';
import { useGSAP } from '@gsap/react';

function Canvas({ startIndex = 0 }) {
    const [index, setIndex] = React.useState(startIndex);
    const canvasRef = useRef(null);
    
    // Set canvas size on mount
    useEffect(() => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = rect.height;
    }, []);
    
    useGSAP(() => { 
        gsap.to({ value: startIndex }, {
            value: startIndex + 149,
            duration: 3,
            repeat: -1,
            ease: "linear",
            onUpdate: function() {
                setIndex(Math.floor(this.targets()[0].value));
            }
        });
    }, { dependencies: [startIndex] });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = canvasImages[index];
        
        img.onload = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        
        img.onerror = () => {
            console.error(`Failed to load image: ${canvasImages[index]}`);
        };
    }, [index]);

    return <canvas ref={canvasRef} id="canvas" 
    className='w-72 h-72'
    ></canvas>;
}

export default Canvas;