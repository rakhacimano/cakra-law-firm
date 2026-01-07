'use client';
import styles from './Hero.module.css';
import GridContainer from '../layout/GridContainer';
import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className={styles.heroSection}>
            <GridContainer>
                <div className={styles.contentWrapper}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className={styles.mainHeading}
                    >
                        <h1 className={styles.headline}>
                            <span className={styles.line}>Legal Excellence</span>
                            <span className={styles.line}>Redefined.</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={styles.subContent}
                    >
                        <p className={styles.description}>
                            We provide clarity in a complex world.
                            Uncompromising representation for those who demand the absolute best.
                        </p>
                        <div className={styles.ctaWrapper}>
                            <button className={styles.ctaButton}>Our Practice</button>
                        </div>
                    </motion.div>
                </div>
            </GridContainer>
        </section>
    );
}
