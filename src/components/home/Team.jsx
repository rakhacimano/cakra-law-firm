import styles from './Team.module.css';
import GridContainer from '../layout/GridContainer';

const team = [
    { id: 1, name: 'Alexander Cakra', role: 'Managing Partner', img: '/assets/images/partner_1.png' },
    { id: 2, name: 'Elena Vostrova', role: 'Senior Partner, Litigation', img: '/assets/images/partner_2.png' },
    { id: 3, name: 'Julian Reed', role: 'Associate, IP Strategy', img: '/assets/images/partner_3.png' },
];

export default function Team() {
    return (
        <section className={styles.teamSection}>
            <GridContainer>
                <div className={styles.header}>
                    <h2>The Architects of Defense</h2>
                </div>
                <div className={styles.grid}>
                    {team.map((member) => (
                        <div key={member.id} className={styles.memberCard}>
                            <div className={styles.imageWrapper}>
                                <img src={member.img} alt={member.name} className={styles.image} />
                            </div>
                            <div className={styles.info}>
                                <h3 className={styles.name}>{member.name}</h3>
                                <p className={styles.role}>{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </GridContainer>
        </section>
    );
}
