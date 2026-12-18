import React from 'react';
import Link from '@docusaurus/Link';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  return (
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.copy}>
          <h1>
            Apache <span>Kvrocks<sup>™</sup></span>
          </h1>
          <p>{siteConfig.tagline}</p>
          <div className={styles.actions}>
            <Link className={styles.quickStart} to="/docs/getting-started">
              Quick start
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                <path d="M4 12h16M13 5l7 7-7 7" />
              </svg>
            </Link>
            <Link to="https://github.com/apache/kvrocks">
              <span className="header-github-link" aria-hidden="true" />
              GitHub
            </Link>
          </div>
        </div>
        <div className={styles.illustration}>
          <img
            src={require('@site/static/img/hero.png').default}
            width={1157}
            height={860}
            alt=""
          />
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  return (
    <HtmlClassNameProvider className={styles.home}>
      <Layout description="Apache Kvrocks is a distributed key-value database built on RocksDB and compatible with the Redis protocol.">
        <main>
          <HomepageHeader />
          <HomepageFeatures />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
