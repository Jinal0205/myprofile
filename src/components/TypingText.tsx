import { useEffect, useState } from "react";

interface TypingTextProps {
  texts: string[];
  speed?: number;
  delay?: number;
}

export default function TypingText({ texts, speed = 100, delay = 2000 }: TypingTextProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = texts[currentTextIndex];

    if (isDeleting) {
      // Deleting characters
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.slice(0, -1));
      }, speed / 1.5);
    } else {
      // Typing characters
      timer = setTimeout(() => {
        setCurrentText((prev) => fullText.slice(0, prev.length + 1));
      }, speed);
    }

    // Switch states based on text length
    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, speed, delay]);

  return (
    <span className="relative inline-flex items-center min-h-[1.5em] font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
      <span>{currentText}</span>
      <span className="w-1.5 h-[1.1em] ml-1.5 bg-secondary rounded-full animate-pulse" />
    </span>
  );
}
