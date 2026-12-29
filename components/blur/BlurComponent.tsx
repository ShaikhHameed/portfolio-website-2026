import styles from './blur.module.css'

export default function BlurComponent() {
    return (
        <>
            <div className={styles.blur_container}>
                <div className={`${styles.radial_blur} ${styles.blur}`}></div>
                <div className={`${styles.colour_blur} ${styles.blur}`}></div>
            </div>
        </>
    )
}