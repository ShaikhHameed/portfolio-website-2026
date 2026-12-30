import styles from './resume.module.css';

export default function ResumeDownloadButton(){
    return (
        <button className={styles.resume_btn}><span>Download Resume</span></button>
    )
}