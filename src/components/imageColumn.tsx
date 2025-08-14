"use client";

// External Libraries
import Image from "next/image";
import { useEffect, useRef } from "react";

// Interfaces
import { ImageColumnProps } from "@/interfaces/ImageColumnProps";

export default function ImageColumn({ images, direction = "up" }: ImageColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(1.75); // ref para manter velocidade sem reiniciar o loop

  // Detectar scroll e reduzir velocidade temporariamente
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      speedRef.current = 0.5; // reduz velocidade durante scroll
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        speedRef.current = 1.75; // volta ao normal
      }, 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  // Animação infinita contínua
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let translateY = 0;

    const animate = () => {
      translateY += direction === "up" ? -speedRef.current : speedRef.current;
      const contentHeight = container.scrollHeight / 2;

      // Loop contínuo
      if (Math.abs(translateY) >= contentHeight) {
        translateY += direction === "up" ? contentHeight : -contentHeight;
      }

      container.style.transform = `translateY(${translateY}px)`;
      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [direction]);

  const loopedImages = [...images, ...images];

  return (
    <div className="relative overflow-hidden">
      <div ref={containerRef} className="flex flex-col">
        {loopedImages.map((src, idx) => (
          <div key={idx} className="relative w-full h-64 mb-4">
            <Image src={src} alt={`image-${idx}`} fill className="object-cover" unoptimized />
          </div>
        ))}
      </div>
    </div>
  );
}