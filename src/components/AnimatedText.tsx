import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedTextProps {
  text: string;
  className?: string;
  elementType?: React.ElementType;
  delay?: number;
}

export default function AnimatedText({ text, className = '', elementType: Element = 'div', delay = 0 }: AnimatedTextProps) {
  const textRef = useRef<any>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const split = new SplitType(textRef.current, { types: 'chars,words' });

    const ctx = gsap.context(() => {
      gsap.from(split.chars, {
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        rotateX: -90,
        stagger: 0.02,
        duration: 0.8,
        ease: 'power3.out',
        delay: delay,
      });
    }, textRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [text, delay]);

  return (
    <Element ref={textRef} className={className}>
      {text}
    </Element>
  );
}
