'use client';
import styles from './menu.module.css';
import { useState } from 'react';

export default function Menu() {
    const [open,setOpen] = useState<boolean>(false);
    return (
        <>
            <div className={styles.menu_btn} onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</div>
            <div className={`${styles.menu_box} ${open?styles.open:null}`}>
                <ul>
                    <li>About</li>
                    <li>Work</li>
                    <li>Contact</li>
                </ul>
            </div>
        </>
    )
}