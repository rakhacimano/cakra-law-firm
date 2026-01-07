import styles from './Services.module.css';
import GridContainer from '../layout/GridContainer';

const services = [
    {
        id: 1,
        title: 'Corporate Litigation',
        desc: 'Strategic defense for high-stakes commercial disputes.',
        image: '/assets/images/service_litigation.png'
    },
    {
        id: 2,
        title: 'Intellectual Property',
        desc: 'Safeguarding innovation in a digital global economy.',
        image: '/assets/images/service_corporate.png' // Using corporate img as placeholder for IP
    },
    {
        id: 3,
        title: 'Mergers & Acquisitions',
        desc: 'Architecting complex deals with precision and foresight.',
        image: '/assets/images/service_corporate.png'
    },
    {
        id: 4,
        title: 'Private Wealth',
        desc: 'Discreet asset management for the ultra-high-net-worth.',
        image: '/assets/images/service_litigation.png' // Utilizing existing assets
    },
];

export default function Services() {
    return (
        <section className={styles.servicesSection}>
            <GridContainer>
                <div className={styles.headerBlock}>
                    <span className={styles.subTitle}>Expertise</span>
                    <h2 className={styles.sectionTitle}>Areas of Practice</h2>
                </div>

                <div className={styles.grid}>
                    {services.map((service) => (
                        <div key={service.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img src={service.image} alt={service.title} className={styles.cardImage} />
                                <div className={styles.cardOverlay}></div>
                            </div>
                            <div className={styles.cardContent}>
                                <span className={styles.index}>0{service.id}</span>
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardDesc}>{service.desc}</p>
                                <a href="#" className={styles.learnMore}>Learn More &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </GridContainer>
        </section>
    );
}
