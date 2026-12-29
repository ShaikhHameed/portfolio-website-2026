
import { useLoading } from '@/app/context/loading/LoadingContext';
import styles from './loader.module.css';

export default function LoaderComponent() {
    const {LoadNumber} = useLoading();
    return (
        <>
            <div className={styles.loader_container}>
                <div className={styles.loader_control}>
                    <p>Fine Tuning Your Experience</p>
                </div>
                <div className={styles.Loading_container}>
                    <span>{String(LoadNumber).padStart(2,"0")}</span>
                </div>
            </div>
        </>
    )
}