'use client';
import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import GridContainer from '../layout/GridContainer';

export default function Navbar() {
    const [lang, setLang] = useState('EN');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
            <GridContainer className={styles.navGrid}>
                <div className={styles.brand}>
                    CAKRA
                </div>
                <div className={styles.controls}>
                    <button
                        className={`${styles.langBtn} ${lang === 'EN' ? styles.active : ''}`}
                        onClick={() => setLang('EN')}
                    >
                        EN
                    </button>
                    <span className={styles.divider}>|</span>
                    <button
                        className={`${styles.langBtn} ${lang === 'ID' ? styles.active : ''}`}
                        onClick={() => setLang('ID')}
                    >
                        ID
                    </button>
                </div>
            </GridContainer>
        </nav>
    );
}
