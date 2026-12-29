import styles from './contact.module.css';

export default function ContactComponent() {
    return (
        <>
            <div className="container mx-auto pt-20 px-4 md:px-0">
                <div className="grid grid-cols-1 md:grid-cols-5">
                    <div className="col-span-2">
                        <h1 className={styles.contact_title}>Let's Connect</h1>
                    </div>
                    <div className="col-span-2">
                        <div className={`${styles.contact_group} mt-2`}>
                            <div>hamidkshaikh@gmail.com</div>
                            <div>+91 9150830564</div>
                        </div>

                        <div className={styles.contact_group}>
                            <div>LinkedIN</div>
                            <div>Github</div>
                            <div>Resume</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.contact_footer}>
                <div className={styles.footer_year}>@2027</div>
                <div className={styles.footer_title}>Shaikh Hameed Kamal</div>
            </div>
        </>
    )
}