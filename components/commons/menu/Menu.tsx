'use client';
import Link from 'next/link';
import styles from './menu.module.css';
import { useEffect, useState } from 'react';

export default function Menu() {
    const [open,setOpen] = useState<boolean>(false);
    useEffect(()=>{
        
    },[]);
    return (
        <>
            <div className={styles.menu_btn} onClick={()=>setOpen(!open)}>{open?"Close":"Menu"}</div>
            <div className={`${styles.menu_box} ${open?styles.open:null}`}>
                <ul>
                    <Link href={'/'}>Home</Link>
                    <Link href={'/work'}>Work</Link>
                    <Link href={'/contact'}>Contact</Link>
                </ul>
            </div>
        </>
    )
}