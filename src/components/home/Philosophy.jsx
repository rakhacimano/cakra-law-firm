import styles from './Philosophy.module.css';
import GridContainer from '../layout/GridContainer';

export default function Philosophy() {
    return (
        <section className={styles.philosophySection}>
            <GridContainer>
                <div className={styles.imageColumn}>
                    <img src="/assets/images/philosophy_bg.png" alt="Our Team Strategy" className={styles.image} />
                </div>

                <div className={styles.textColumn}>
                    <h3 className={styles.sectionHeader}>Firm Philosophy</h3>
                    <h2 className={styles.headline}>Silence is Power.</h2>
                    <div className={styles.divider}></div>

                    <p className={styles.editorialText}>
                        In the theatre of law, noise is a distraction. We believe in the precision of the argument and the clarity of the strategy.
                    </p>
                    <p className={styles.editorialText}>
                        Founded on the principle that true authority stands on a foundation of rigorous research and unshakeable ethics, we navigate the complexities of the legal system with a calm, calculated dominance.
                    </p>
                    <blockquote className={styles.quote}>
                        “We don't need to shout to be heard. Our competence speaks for itself.”
                    </blockquote>
                </div>
            </GridContainer>
        </section>
    );
}
