import React, { useEffect, useRef, useState } from 'react';

export default function ScrollAnimation({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const currentElement = domRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  const getHiddenClasses = () => {
    if (direction === "left") return "opacity-0 -translate-x-20 scale-95";
    if (direction === "right") return "opacity-0 translate-x-20 scale-95";
    return "opacity-0 translate-y-12 scale-95";
  };

  return (
    <div
      ref={domRef}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-1000 ease-out transform will-change-transform ${
        isVisible
          ? "opacity-100 translate-x-0 translate-y-0 scale-100"
          : getHiddenClasses()
      } ${className}`}
    >
      {children}
    </div>
  );
}