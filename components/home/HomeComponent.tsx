import Link from 'next/link';
import styles from './home.module.css';

export default function HomeComponent() {
    return (
        <>
            <section className={styles.hero_banner}>
                <div className={styles.hero_control}>
                    <h1>Shaikh Hameed Kamal</h1>
                    <h2>Full Stack Software Developer</h2>
                </div>
                <div className={styles.hero_location_container}>
                    <div className={styles.hero_location}><span>Mumbai, India</span> <span>19.182755° N, 72.840157°
                        E</span></div>
                </div>
            </section>
        </>
    )
}