import React from 'react';
import styles from './Menu.module.css';
import dish1 from '../../assets/dish_1.svg';
import dish2 from '../../assets/dish_2.svg';
import dish3 from '../../assets/dish_3.svg';

const DISHES = [
  {
    id: 'garden-thali',
    name: 'Garden thali',
    description: 'Seasonal vegetables, dal, rice and roti',
    price: 249,
    image: dish1,
    alt: 'Garden thali: a round plate of seasonal vegetables, dal and rice with small bowls of chutney',
  },
  {
    id: 'paneer-tikka-bowl',
    name: 'Paneer tikka bowl',
    description: 'Grilled paneer, greens and fragrant rice',
    price: 289,
    image: dish2,
    alt: 'Paneer tikka bowl: grilled paneer cubes and greens over fragrant rice in a terracotta-coloured sauce',
  },
  {
    id: 'masala-dosa',
    name: 'Masala dosa',
    description: 'Crisp dosa, coconut chutney and sambar',
    price: 179,
    image: dish3,
    alt: 'Masala dosa: a golden crisp dosa folded on a plate with coconut chutney and sambar',
  },
];

const formatPrice = (price) => `₹${price}`;

export default function Menu() {
  return (
    <section id="menu" className={styles.menu} aria-labelledby="menu-heading">
      <div className={styles.inner}>
        <h2 id="menu-heading" className={styles.heading}>
          Explore our menu
        </h2>
        <p className={styles.subtitle}>Three favourites from our kitchen.</p>

        <ul className={styles.grid}>
          {DISHES.map((dish) => (
            <li key={dish.id} className={styles.item}>
              <article className={styles.card}>
                <img
                  className={styles.image}
                  src={dish.image}
                  width="640"
                  height="400"
                  alt={dish.alt}
                  loading="lazy"
                  decoding="async"
                />
                <h3 className={styles.name}>{dish.name}</h3>
                <p className={styles.price}>
                  <span className={styles.srOnly}>Price: </span>
                  {formatPrice(dish.price)}
                </p>
                <p className={styles.description}>{dish.description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
