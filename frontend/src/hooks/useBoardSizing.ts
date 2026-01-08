import { useEffect, useRef, useState } from 'react';
import { clampTileSize } from '../components/utils/boardSizing';

/**
 * Hook to manage board sizing based on container size
 */
export function useBoardSizing() {
  const boardRef = useRef<HTMLDivElement>(null);
  const [tileSize, setTileSize] = useState(60);

  useEffect(() => {
    const updateSize = () => {
      if (!boardRef.current) return;
      
      const container = boardRef.current;
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      
      // Account for coordinate column (24px) and row (24px) that are part of the grid
      const coordSize = 24;
      
      // Use 85% of available space for breathing room (between 80-90%)
      const sizeMultiplier = 0.95;
      
      const availableWidth = (containerWidth - coordSize) * sizeMultiplier;
      const availableHeight = (containerHeight - coordSize) * sizeMultiplier;
      
      // Use the smaller dimension to maintain square board and equal spacing
      const maxTileSize = Math.min(availableWidth, availableHeight) / 8;
      const clampedSize = clampTileSize(maxTileSize);
      
      setTileSize(clampedSize);
    };

    // Initial size calculation
    updateSize();
    
    // Use ResizeObserver for container size changes
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
    });
    
    if (boardRef.current) {
      resizeObserver.observe(boardRef.current);
    }
    
    // Also listen to window resize as fallback
    window.addEventListener('resize', updateSize);
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  return { tileSize, boardRef };
}
