'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroSlideshow.module.css';

const slides = [
  {
    image: '/images/hero-slide-1.png',
    title: 'PRINTED TEES\nCOLLECTION',
    subtitle: 'Express yourself',
    cta: 'Shop Now',
    href: '/collections/printed-tees',
  },
  {
    image: '/images/hero-slide-2.png',
    title: 'WOMENS\nCOLLECTION',
    subtitle: 'New Season Essentials',
    cta: 'Shop Now',
    href: '/collections/womens',
  },
  {
    image: '/images/hero-slide-3.png',
    title: 'NEW\nARRIVALS',
    subtitle: 'Just Dropped',
    cta: 'Shop Now',
    href: '/collections/new-arrivals',
  },
];

export default function HeroSlideshow() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback((index: number) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrent(index);
    setTimeout(() => setIsTransitioning(false), 600);
  }, [isTransitioning]);

  useEffect(() => {
    const timer = setInterval(() => {
      goToSlide((current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [current, goToSlide]);

  return (
    <section className={styles.hero}>
      {slides.map((slide, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === current ? styles.active : ''}`}
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={i === 0}
            className={styles.slideImage}
            sizes="100vw"
          />
          <div className={styles.overlay} />
          <div className={styles.content}>
            <p className={styles.subtitle}>{slide.subtitle}</p>
            <h1 className={styles.title}>{slide.title}</h1>
            <Link href={slide.href} className={styles.cta}>
              {slide.cta}
            </Link>
          </div>
        </div>
      ))}
      <div className={styles.dots}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
