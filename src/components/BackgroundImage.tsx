'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import bgSrc from '../../photo_2025-09-02 13.41.22.jpeg';

export default function BackgroundImage() {
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => setIsMounted(true), []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {isMounted && (
        <Image
          src={bgSrc}
          alt="Background"
          fill
          priority
          sizes="100vw"
          className="object-cover blur-sm md:blur-md z-0"
          quality={80}
          style={{ objectPosition: 'center 30%' }}
        />
      )}
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 z-10 bg-black/50 backdrop-blur-md" />
    </div>
  );
}


