"use client";

import { cloneElement, isValidElement, useEffect, useRef, useState } from "react";

function getText(node) {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(getText).join("");
  }

  if (isValidElement(node)) {
    return getText(node.props.children);
  }

  return "";
}

function animateText(node, characterIndex) {
  if (typeof node === "string" || typeof node === "number") {
    return Array.from(String(node)).map((character) => {
      if (/\s/.test(character)) {
        return character;
      }

      const index = characterIndex.current;
      characterIndex.current += 1;

      return (
        <span
          className="scroll-type-char"
          key={`character-${index}`}
          style={{ animationDelay: `${Math.min(index * 22, 2000)}ms` }}
        >
          {character}
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return node.map((child) => animateText(child, characterIndex));
  }

  if (isValidElement(node) && node.props.children !== undefined) {
    return cloneElement(node, {}, animateText(node.props.children, characterIndex));
  }

  return node;
}

export default function ScrollType({ children, immediate = false }) {
  const elementRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(immediate);
  const [isObserved, setIsObserved] = useState(false);
  const text = getText(children);
  const characterIndex = useRef(0);
  characterIndex.current = 0;

  useEffect(() => {
    const element = elementRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (immediate || prefersReducedMotion || !("IntersectionObserver" in window)) {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (element) {
      setIsObserved(true);
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [immediate]);

  return (
    <span
      className={`scroll-type${isObserved ? " scroll-type-ready" : ""}${
        hasEntered ? " scroll-type-active" : ""
      }`}
      ref={elementRef}
    >
      <span className="scroll-type-accessible">{text}</span>
      <span aria-hidden="true" className="scroll-type-visual">
        {animateText(children, characterIndex)}
      </span>
    </span>
  );
}
