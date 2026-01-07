import styles from './Contact.module.css';
import GridContainer from '../layout/GridContainer';

export default function Contact() {
    return (
        <section className={styles.contactSection}>
            <GridContainer>
                <div className={styles.contentWrapper}>
                    <div className={styles.infoBlock}>
                        <span className={styles.subTitle}>Contact Us</span>
                        <h2>Start the Conversation.</h2>
                        <address className={styles.address}>
                            <p className={styles.officeName}>Cakra Law Firm Jakarta</p>
                            <p>Sudirman Central Business District</p>
                            <p>Equity Tower, 35th Floor</p>
                            <p>Jakarta, 12190</p>
                            <br />
                            <div className={styles.contactLinks}>
                                <a href="mailto:info@cakra.law">info@cakra.law</a>
                                <p>+62 21 555 0123</p>
                            </div>
                        </address>
                    </div>
                    <div className={styles.formBlock}>
                        <p className={styles.inquiryText}>
                            "Justice delayed is justice denied." <br />
                            <span className={styles.inquirySub}>Secure your appointment today.</span>
                        </p>
                        <button className={styles.contactBtn}>Request Appointment</button>
                    </div>
                </div>
            </GridContainer>
        </section>
    );
}
