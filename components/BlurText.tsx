"use client";

import { motion, useAnimation, Variants } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = {
  as?: keyof JSX.IntrinsicElements;
  text: string;
  className?: string;
  once?: boolean;
  delayPerChar?: number; // in ms
};

export default function BlurText({
  as = "h1",
  text,
  className = "",
  once = true,
  delayPerChar = 15,
}: Props) {
  const controls = useAnimation();
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            controls.start("visible");
            if (once) io.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [controls, once]);

  const Tag = as as any;
  const chars = Array.from(text);

  const variants: Variants = {
    hidden: { opacity: 0, filter: "blur(6px)", y: 8 },
    visible: { opacity: 1, filter: "blur(0px)", y: 0 },
  };

  return (
    <Tag ref={ref} className={className}>
      {chars.map((c, i) => (
        <motion.span
          key={i + c}
          initial="hidden"
          animate={controls}
          variants={variants}
          transition={{ duration: 0.5, delay: (i * delayPerChar) / 1000, ease: "easeOut" }}
          style={{ display: "inline-block", willChange: "filter, transform, opacity" }}
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </Tag>
  );
}
