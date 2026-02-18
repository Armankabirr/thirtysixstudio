import { useEffect, useRef, useState } from "react";
import canvasImages from "./canvasimages";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

function Canvas({ details }) {
  const { startIndex, numImages, duration, size, top, left, zIndex } = details;

  const [index, setIndex] = useState(startIndex);
  const canvasRef = useRef(null);
  const [scrollSpeed] = useState(() => Math.random().toFixed(1));
  const imagesLoadedRef = useRef({});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Limit pixel ratio for performance on large canvases
    const scale = Math.min(window.devicePixelRatio, 2);
    const maxDimension = 1000; // Maximum canvas dimension
    
    let width = canvas.offsetWidth * scale;
    let height = canvas.offsetHeight * scale;
    
    // Scale down if too large
    if (width > maxDimension || height > maxDimension) {
      const scaleFactor = maxDimension / Math.max(width, height);
      width *= scaleFactor;
      height *= scaleFactor;
    }
    
    canvas.width = width;
    canvas.height = height;
  }, []);

  useGSAP(() => {
    if (!canvasRef.current) return;
    
    const animationData = { frame: startIndex };
    
    const tl = gsap.timeline({ repeat: -1 });
    
    tl.to(animationData, {
      frame: startIndex + numImages - 1,
      duration: duration,
      ease: "linear",
      onUpdate: () => {
        setIndex(Math.round(animationData.frame));
      },
    });
    
    return () => {
      tl.kill();
    };
  }, { scope: canvasRef, dependencies: [startIndex, numImages, duration] });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const scale = Math.min(window.devicePixelRatio, 2);
    const ctx = canvas.getContext("2d", { alpha: false });
    
    // Check if image index is valid
    if (index < 0 || index >= canvasImages.length) {
      console.error(`Invalid index ${index}, max is ${canvasImages.length - 1}`);
      return;
    }
    
    const img = new Image();
    const imageSrc = canvasImages[index];
    
    // Use cached image if available
    if (imagesLoadedRef.current[index]) {
      requestAnimationFrame(() => {
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(imagesLoadedRef.current[index], 0, 0, canvas.offsetWidth, canvas.offsetHeight);
      });
      return;
    }
    
    img.src = imageSrc;
    
    img.onload = () => {
      imagesLoadedRef.current[index] = img;
      requestAnimationFrame(() => {
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.offsetWidth, canvas.offsetHeight);
      });
    };
    
    img.onerror = () => {
      console.error(`Failed to load image at index ${index}: ${imageSrc}`);
    };
  }, [index]);

  return (
    <canvas
      data-scroll
      data-scroll-speed={scrollSpeed}
      ref={canvasRef}
      className="absolute"
      style={{
        width: `${size * 1.8}px`,
        height: `${size * 1.8}px`,
        top: `${top}%`,
        left: `${left}%`,
        zIndex: `${zIndex}`,
      }}
    ></canvas>
  );
}

export default Canvas;