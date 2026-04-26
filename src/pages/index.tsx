import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import React, {useEffect} from "react";
import styles from './index.module.css';

function HomepageHeader() {
    const {siteConfig} = useDocusaurusContext();
    return (
        <header className={clsx('hero', styles.heroBanner)}>
            <div className={styles.heroLeft}>
                <Link to="https://github.com/afaneca/myfin" className={styles.heroPill}>
                    ★ Open Source on GitHub
                </Link>
                <img
                    src="/img/myfin-logo-transparent.png"
                    alt="MyFinBudget Logo"
                    className={styles.heroLogo}
                />
                <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
                <div className={styles.buttons}>
                    <Link
                        className={clsx('button button--lg', styles.btnPrimary)}
                        to="/docs/intro">
                        Get Started
                    </Link>
                    <Link
                        className={clsx('button button--lg', styles.btnOutline)}
                        to="/docs/intro#demo-account---try-it-for-yourself">
                        Try the Demo
                    </Link>
                </div>
            </div>
            <div className={styles.heroRight}>
                <img
                    src="/img/myfin-preview-frames.png"
                    alt="MyFin Budget App Preview"
                    className={styles.heroImage}
                />
            </div>
        </header>
    );
}

function OpenSourceBanner() {
    return (
        <section className={styles.openSourceSection}>
            <div className="container">
                <div className={styles.openSourceContent}>
                    <p className={styles.openSourceHeadline}>Free, open-source and self-hosted.</p>
                    <p className={styles.openSourceText}>
                        Run MyFin on your own infrastructure. Your data, your rules.
                    </p>
                    <Link
                        className={clsx('button button--lg', styles.btnGithub)}
                        to="https://github.com/afaneca/myfin">
                        ★ View on GitHub
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default function Home(): ReactNode {
    const {siteConfig} = useDocusaurusContext();

    useEffect(() => {
        const html = document.documentElement;
        const navbar = document.querySelector<HTMLElement>('.navbar');
        const isDark = () => html.getAttribute('data-theme') === 'dark';

        const update = () => {
            const progress = 0.15 + 0.85 * Math.min(window.scrollY / 120, 1);
            if (navbar) {
                const [r, g, b] = isDark() ? [37, 54, 73] : [255, 255, 255];
                navbar.style.background = `rgba(${r}, ${g}, ${b}, ${progress})`;
                navbar.style.boxShadow = progress > 0.5 ? '0 1px 10px rgba(0,0,0,0.15)' : 'none';
            }
            html.classList.toggle('navbar-at-top', window.scrollY < 60);
        };

        html.classList.add('home-page', 'navbar-at-top');
        update();
        window.addEventListener('scroll', update, {passive: true});
        return () => {
            window.removeEventListener('scroll', update);
            html.classList.remove('home-page', 'navbar-at-top');
            if (navbar) {
                navbar.style.background = '';
                navbar.style.boxShadow = '';
            }
        };
    }, []);

    return (
        <Layout
            title={`${siteConfig.title}`}
            description="The open-source personal finance manager">
            <HomepageHeader/>
            <main>
                <HomepageFeatures/>
                <OpenSourceBanner/>
            </main>
        </Layout>
    );
}