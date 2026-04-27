import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Head from '@docusaurus/Head';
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

        const update = () => {
            const isAtTop = window.scrollY < 60;
            const progress = 0.15 + 0.85 * Math.min(window.scrollY / 120, 1);
            const navbar = document.querySelector<HTMLElement>('.navbar');
            if (navbar) {
                const [r, g, b] = [16, 37, 78];
                navbar.style.background = `rgba(${r}, ${g}, ${b}, ${progress})`;
                navbar.style.boxShadow = progress > 0.5 ? '0 1px 10px rgba(0,0,0,0.15)' : 'none';
                navbar.style.setProperty('--ifm-navbar-link-color', 'rgba(255, 255, 255, 0.88)');
                navbar.style.setProperty('--ifm-navbar-link-hover-color', '#ffffff');

                const colorModeButton = navbar.querySelector<HTMLElement>("[class*='colorModeToggle'] button");
                const colorModeIcons = navbar.querySelectorAll<HTMLElement>(
                    "[class*='colorModeToggle'] svg, [class*='toggleIcon'], [class*='lightToggleIcon'], [class*='darkToggleIcon'], [class*='systemToggleIcon']"
                );
                const colorModePaths = navbar.querySelectorAll<SVGPathElement>(
                    "[class*='colorModeToggle'] svg path, [class*='toggleIcon'] path, [class*='lightToggleIcon'] path, [class*='darkToggleIcon'] path, [class*='systemToggleIcon'] path"
                );

                if (colorModeButton) {
                    colorModeButton.style.color = '#ffffff';
                }
                colorModeIcons.forEach((icon) => {
                    icon.style.color = '#ffffff';
                    icon.style.fill = '#ffffff';
                });
                colorModePaths.forEach((path) => {
                    path.style.fill = '#ffffff';
                });
            }
            html.classList.toggle('navbar-at-top', isAtTop);
        };

        const themeObserver = new MutationObserver(() => {
            update();
        });
        const navbarObserver = new MutationObserver(() => {
            update();
        });

        html.classList.add('home-page', 'navbar-at-top');
        themeObserver.observe(html, {attributes: true, attributeFilter: ['data-theme']});
        navbarObserver.observe(document.body, {childList: true, subtree: true});
        update();
        window.addEventListener('scroll', update, {passive: true});
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
            themeObserver.disconnect();
            navbarObserver.disconnect();
            html.classList.remove('home-page', 'navbar-at-top');
            const navbar = document.querySelector<HTMLElement>('.navbar');
            if (navbar) {
                navbar.style.background = '';
                navbar.style.boxShadow = '';

                const colorModeButton = navbar.querySelector<HTMLElement>("[class*='colorModeToggle'] button");
                const colorModeIcons = navbar.querySelectorAll<HTMLElement>(
                    "[class*='colorModeToggle'] svg, [class*='toggleIcon'], [class*='lightToggleIcon'], [class*='darkToggleIcon'], [class*='systemToggleIcon']"
                );
                const colorModePaths = navbar.querySelectorAll<SVGPathElement>(
                    "[class*='colorModeToggle'] svg path, [class*='toggleIcon'] path, [class*='lightToggleIcon'] path, [class*='darkToggleIcon'] path, [class*='systemToggleIcon'] path"
                );

                if (colorModeButton) {
                    colorModeButton.style.color = '';
                }
                colorModeIcons.forEach((icon) => {
                    icon.style.color = '';
                    icon.style.fill = '';
                });
                colorModePaths.forEach((path) => {
                    path.style.fill = '';
                });
            }
        };
    }, []);

    return (
        <Layout
            title={`${siteConfig.title}`}
            description="The open-source personal finance manager">
            <Head>
                {/* Synchronous inline script — runs before first paint to prevent
                    a flash of black navbar text in light mode over the blue hero. */}
                <script>{`document.documentElement.classList.add('home-page','navbar-at-top');`}</script>
            </Head>
            <HomepageHeader/>
            <main>
                <HomepageFeatures/>
                <OpenSourceBanner/>
            </main>
        </Layout>
    );
}