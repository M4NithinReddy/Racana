import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export const ExplodedView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Configuration for 192 frames in public/FrameFinal
  const frameCount = 192;
  const currentFrame = (index: number) => 
    `/FrameFinal/${String(index).padStart(5, '0')}.jpg`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll progress (0 to 1) to frame index (1 to 192)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setIsLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Update canvas on frameIndex change
  useEffect(() => {
    const render = () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext('2d');
      if (!canvas || !context || images.length === 0) return;

      const index = Math.floor(frameIndex.get());
      const img = images[index - 1] || images[0];

      // Implement a dynamic center-crop stitching algorithm to hide the AI video artifact.
      // The underlying frames have a vertical split that grows as the animation progresses.
      // We will slice the image perfectly in half, skip the split area, and draw them together.
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;
      
      // Calculate a dynamic gap width to crop out the center seam.
      // Adjust maxGap up or down depending on how wide the seam gets at frame 192.
      const maxGap = 80; 
      const currentGap = (index / 192) * maxGap;
      
      const leftSrcWidth = (imgWidth / 2) - (currentGap / 2);
      const rightSrcWidth = (imgWidth / 2) - (currentGap / 2);
      const rightSrcX = (imgWidth / 2) + (currentGap / 2);
      
      const effectiveImgWidth = leftSrcWidth + rightSrcWidth;
      const ratio = Math.min(canvasWidth / effectiveImgWidth, canvasHeight / imgHeight);
      
      const leftDestWidth = leftSrcWidth * ratio;
      const rightDestWidth = rightSrcWidth * ratio;
      const newHeight = imgHeight * ratio;
      
      const x = (canvasWidth - (leftDestWidth + rightDestWidth)) / 2;
      const y = (canvasHeight - newHeight) / 2;

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      
      // Draw left half
      context.drawImage(
        img,
        0, 0, leftSrcWidth, imgHeight,
        x, y, leftDestWidth, newHeight
      );
      
      // Draw right half immediately next to it (perfect slice stitch)
      context.drawImage(
        img,
        rightSrcX, 0, rightSrcWidth, imgHeight,
        x + leftDestWidth, y, rightDestWidth, newHeight
      );
    };

    const unsubscribe = frameIndex.on("change", render);
    // Initial render
    if (isLoaded) render();

    return () => unsubscribe();
  }, [images, isLoaded, frameIndex]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div ref={containerRef} className="relative h-[300vh] w-full bg-surface">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* The fog-grey background is already set via bg-surface in index.css */}
        <canvas 
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
        

      </div>
    </div>
  );
};
