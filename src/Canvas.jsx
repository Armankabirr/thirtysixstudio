import React, { useEffect, useRef } from 'react';
import canvasImages from './canvasImages';

function Canvas() {
    const [index, setIndex] = React.useState({value:0});
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.src = canvasImages[index.value];
        img.onload = () => {
            ctx.drawImage(img, 0, 0);
        };
    });

    return <canvas ref={canvasRef} id= "canvas" 
    className='w-[18rem] h-[18rem]'
    ></canvas>;
}

export default Canvas;