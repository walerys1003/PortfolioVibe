import { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
}

export default function Typewriter({ text, speed = 100, delay = 0, className = '' }: TypewriterProps) {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const startTyping = () => {
      setIsTyping(true);
      setCurrentIndex(0);
      setDisplayText('');
    };

    const timer = setTimeout(startTyping, delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!isTyping) return;

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else {
      // Reset after a pause
      const resetTimer = setTimeout(() => {
        setCurrentIndex(0);
        setDisplayText('');
      }, 2000);

      return () => clearTimeout(resetTimer);
    }
  }, [currentIndex, text, speed, isTyping]);

  return (
    <div className={`typewriter ${className}`}>
      {displayText}
      <span className="animate-pulse">|</span>
    </div>
  );
}
