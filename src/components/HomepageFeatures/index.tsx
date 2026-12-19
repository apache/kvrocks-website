import React from 'react';
import styles from './styles.module.css';

const features = [
  {
    title: 'Namespaces',
    description: 'Give each namespace its own access token.',
    icon: (
      <>
        <path d="M3 23l9-5 9 5v11l-9 5-9-5zM27 23l9-5 9 5v11l-9 5-9-5z" fill="var(--icon-fill)" />
        <path d="M3 23l9 5 9-5M12 28v11M27 23l9 5 9-5M36 28v11" />
        <path d="M15 10l9-5 9 5v11l-9 5-9-5z" fill="var(--home-surface)" />
        <path d="M15 10l9 5 9-5M24 15v11" />
        <path d="M15 10l9-5 9 5-9 5z" fill="var(--accent-fill)" stroke="var(--accent-stroke)" />
      </>
    ),
  },
  {
    title: 'Replication',
    description: 'Replicate writes asynchronously using the RocksDB WAL.',
    icon: (
      <>
        <path d="M3 10v18c0 6 18 6 18 0V10M27 20v18c0 6 18 6 18 0V20" fill="var(--icon-fill)" />
        <ellipse cx="12" cy="10" rx="9" ry="4.5" fill="var(--home-surface)" />
        <ellipse cx="36" cy="20" rx="9" ry="4.5" fill="var(--home-surface)" />
        <path d="M3 19c0 6 18 6 18 0M27 29c0 6 18 6 18 0" />
        <path d="M26 9h12m-4-4 4 4-4 4M10 39h11m-4-4 4 4-4 4" stroke="var(--accent-stroke)" />
      </>
    ),
  },
  {
    title: 'High availability',
    description: 'Automate failover with Redis Sentinel.',
    icon: (
      <>
        <path d="M24 4C18 8 12 10 7 11v9c0 11 7 18 17 24 10-6 17-13 17-24v-9C36 10 30 8 24 4z" fill="var(--icon-fill)" />
        <path d="M13 24h6l4-9 4 16 4-7h4" stroke="var(--accent-stroke)" strokeWidth="2.5" />
      </>
    ),
  },
  {
    title: 'Clustering',
    description: 'Scale across nodes with Redis Cluster clients.',
    icon: (
      <>
        <path d="M24 18v7l-13 7m13-7 13 7" />
        <g stroke="var(--accent-stroke)">
          <path d="M16 8l8-4 8 4v9l-8 4-8-4z" fill="var(--accent-fill)" />
          <path d="M16 8l8 4 8-4m-8 4v9" />
        </g>
        <path d="M3 30l8-4 8 4v9l-8 4-8-4zM29 30l8-4 8 4v9l-8 4-8-4z" fill="var(--icon-fill)" />
        <path d="M3 30l8 4 8-4m-8 4v9m18-13 8 4 8-4m-8 4v9" />
      </>
    ),
  },
];

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features} aria-label="Features">
      {features.map(({title, description, icon}) => (
        <article key={title}>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            {icon}
          </svg>
          <h2>{title}</h2>
          <p>{description}</p>
        </article>
      ))}
    </section>
  );
}
