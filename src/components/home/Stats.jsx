'use client';
import { useRef, useEffect, useState } from 'react';
import styles from './Stats.module.css';
import GridContainer from '../layout/GridContainer';
import { useInView } from 'framer-motion';

const StatItem = ({ label, value, visible }) => {
    // Simple counter animation logic could go here or use a library
    return (
        <div className={styles.statItem}>
            <span className={styles.value}>{value}</span>
            <span className={styles.label}>{label}</span>
        </div>
    )
}

export default function Stats() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <section className={styles.statsSection} ref={ref}>
            <GridContainer>
                <div className={styles.statsWrapper}>
                    <div className={`${styles.statItem} ${isInView ? styles.animate : ''}`}>
                        <span className={styles.value}>98%</span>
                        <span className={styles.label}>Success Rate</span>
                    </div>
                    <div className={`${styles.statItem} ${isInView ? styles.animate : ''}`}>
                        <span className={styles.value}>$500M+</span>
                        <span className={styles.label}>Assets Secured</span>
                    </div>
                    <div className={`${styles.statItem} ${isInView ? styles.animate : ''}`}>
                        <span className={styles.value}>35</span>
                        <span className={styles.label}>Expert Attorneys</span>
                    </div>
                </div>
            </GridContainer>
        </section>
    );
}
