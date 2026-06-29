'use client';

import { use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getCollectionBySlug } from '@/data/collections';
import { getProductsByCollection, products } from '@/data/products';
import ProductCard from '@/components/product/ProductCard';
import styles from './page.module.css';

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const collection = getCollectionBySlug(slug);
  const collectionProducts = getProductsByCollection(slug);

  // Fallback if collection not found
  const displayProducts = collectionProducts.length > 0 ? collectionProducts : products;
  const displayName = collection?.name || slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, ' ');

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <div className={styles.hero}>
        <Image
          src={collection?.heroImage || '/images/category-mens.png'}
          alt={displayName}
          fill
          className={styles.heroImage}
          sizes="100vw"
          priority
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>{displayName}</h1>
        </div>
      </div>

      <div className="container">
        {/* Breadcrumbs */}
        <div className="breadcrumbs">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/collections/mens">Shop</Link>
          <span>/</span>
          <span>{displayName}</span>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.filterBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="4" y1="21" x2="4" y2="14" />
              <line x1="4" y1="10" x2="4" y2="3" />
              <line x1="12" y1="21" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12" y2="3" />
              <line x1="20" y1="21" x2="20" y2="16" />
              <line x1="20" y1="12" x2="20" y2="3" />
            </svg>
            <span>FILTER AND SORT</span>
          </div>
          <div className={styles.toolbarRight}>
            <select className={styles.sortSelect}>
              <option>BEST SELLING</option>
              <option>PRICE: LOW TO HIGH</option>
              <option>PRICE: HIGH TO LOW</option>
              <option>NEWEST</option>
              <option>A-Z</option>
            </select>
            <span className={styles.count}>{displayProducts.length} PRODUCTS</span>
          </div>
        </div>

        {/* Products Grid */}
        <div className={styles.grid}>
          {displayProducts.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
