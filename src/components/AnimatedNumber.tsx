import { useEffect, useState, useRef } from "react";

interface AnimatedNumberProps {
  value: string;
  duration?: number;
  className?: string;
}

export const AnimatedNumber = ({ value, duration = 500, className = "" }: AnimatedNumberProps) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isAnimating, setIsAnimating] = useState(false);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsAnimating(true);
      
      const numericValue = parseFloat(value.replace(/,/g, ""));
      const prevNumericValue = parseFloat(prevValueRef.current.replace(/,/g, "")) || 0;
      
      if (!isNaN(numericValue) && !isNaN(prevNumericValue)) {
        const startTime = Date.now();
        const diff = numericValue - prevNumericValue;
        
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          
          // Easing function for smooth animation
          const easeOutCubic = 1 - Math.pow(1 - progress, 3);
          
          const currentValue = prevNumericValue + diff * easeOutCubic;
          
          // Format the number with appropriate decimals
          const decimals = value.includes(".") ? (value.split(".")[1]?.length || 2) : 2;
          setDisplayValue(currentValue.toFixed(decimals));
          
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setDisplayValue(value);
            setIsAnimating(false);
            prevValueRef.current = value;
          }
        };
        
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(value);
        setIsAnimating(false);
        prevValueRef.current = value;
      }
    }
  }, [value, duration]);

  return (
    <span className={`${className} ${isAnimating ? "text-primary" : ""} transition-colors duration-200`}>
      {displayValue}
    </span>
  );
};
