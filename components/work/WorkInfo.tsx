import React from 'react';
import styles from './workinfo.module.css';

interface InfoPropsType{
    open:boolean,
    closeInfo:()=>void
}

export default function WorkInfo({open,closeInfo}:InfoPropsType) {

    const closeWorkInfo =()=>{
        closeInfo();
    }


    return (
        <>
            <div className={`${styles.work_info_container} ${open?styles.active:null}`} onClick={closeWorkInfo}>
                <div className={styles.work_info_content_box} onClick={(e)=>e.stopPropagation()}>
                    <div className={styles.info_img_tab}>
                        <div className={styles.info_img_title_section}>
                            <div className={styles.info_title}>Premium Work</div>
                            <div></div>
                        </div>
                        <img src="https://img.magnific.com/free-photo/3d-abstract-wave-pattern-background_53876-104422.jpg?semt=ais_hybrid&w=740&q=80" />
                    </div>

                </div>
            </div>
        </>
    );
}