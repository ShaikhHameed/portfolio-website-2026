import styles from './work.module.css';

export default function WorkComponent() {
    return (
        <>
            <div>
                <div className="container mx-auto pt-25">
                    <div className={styles.card_work}></div>
                </div>
                <div className="container mx-auto py-15">
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                    <div className={styles.work_item}>
                        <div className={styles.work_title}>Work One</div>
                        <div className={styles.work_desc}>Full Stack Development | Web Development</div>
                    </div>
                </div>
            </div>
        </>
    )
}