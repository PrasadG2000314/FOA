'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    freeShippingThreshold,
    amountToFreeShipping,
  } = useCart();

  const progressPercent = Math.min(100, ((freeShippingThreshold - amountToFreeShipping) / freeShippingThreshold) * 100);

  // "You may also like" - pick products not in cart
  const cartProductIds = items.map((i) => i.product.id);
  const recommendations = products
    .filter((p) => !cartProductIds.includes(p.id))
    .slice(0, 3);

  return (
    <>
      <div
        className={`overlay ${isCartOpen ? 'active' : ''}`}
        onClick={() => setIsCartOpen(false)}
      />
      <div className={`${styles.drawer} ${isCartOpen ? styles.open : ''}`}>
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>CART</h2>
          <button
            className={styles.closeBtn}
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className={styles.shippingBar}>
          {amountToFreeShipping > 0 ? (
            <p className={styles.shippingText}>
              ONLY <strong>Rs {amountToFreeShipping.toLocaleString()}.00</strong> AWAY FROM FREE SHIPPING
            </p>
          ) : (
            <p className={styles.shippingText}>🎉 You qualify for <strong>FREE SHIPPING!</strong></p>
          )}
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className={styles.itemsContainer}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p>Your cart is currently empty.</p>
              <Link
                href="/collections/mens"
                className="btn btn-primary"
                onClick={() => setIsCartOpen(false)}
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className={styles.items}>
              {items.map((item) => (
                <div key={item.product.id} className={styles.item}>
                  <div className={styles.itemImage}>
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width={80}
                      height={100}
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className={styles.itemInfo}>
                    <button
                      className={styles.wishlistBtn}
                      aria-label="Add to wishlist"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                      </svg>
                    </button>
                    <h4 className={styles.itemName}>{item.product.name}</h4>
                    <p className={styles.itemVariant}>
                      {item.selectedColor}, {item.selectedSize}
                    </p>
                    <p className={styles.itemPrice}>Rs {item.product.price.toLocaleString()}.00</p>
                    <div className={styles.itemActions}>
                      <div className={styles.quantityStepper}>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.product.id)}
                        aria-label="Remove item"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recommendations */}
          {recommendations.length > 0 && (
            <div className={styles.recommendations}>
              <h3 className={styles.recTitle}>YOU MAY ALSO LIKE</h3>
              <div className={styles.recGrid}>
                {recommendations.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className={styles.recItem}
                    onClick={() => setIsCartOpen(false)}
                  >
                    <div className={styles.recImage}>
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        width={80}
                        height={100}
                        style={{ objectFit: 'cover' }}
                      />
                    </div>
                    <div className={styles.recInfo}>
                      <p className={styles.recName}>{product.name}</p>
                      <p className={styles.recPrice}>Rs {product.price.toLocaleString()}.00</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={styles.footer}>
            <p className={styles.footerNote}>Taxes and shipping calculated at checkout</p>
            <button className={styles.checkoutBtn}>
              CHECKOUT • RS {totalPrice.toLocaleString()}.00
            </button>
            <Link
              href="#"
              className={styles.viewCartLink}
              onClick={() => setIsCartOpen(false)}
            >
              VIEW CART
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
