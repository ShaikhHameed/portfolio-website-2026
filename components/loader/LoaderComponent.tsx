import styles from './loader.module.css';

export default function LoaderComponent() {
    return (
        <>
            <div className={styles.loader_container}>
                <div className={styles.loader_control}>
                    <p>Fine Tuning Your Experience</p>
                </div>
                <div className={styles.Loading_container}>
                    <span>98</span>
                </div>
            </div>
        </>
    )
}