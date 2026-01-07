import styles from './GridContainer.module.css';

export default function GridContainer({ children, className = '' }) {
    return (
        <div className={`${styles.gridContainer} ${className}`}>
            {children}
        </div>
    );
}
