'use client';
import styles from './menu.module.css';
import {useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap/all';
import MenuItem from './MenuItem';

export interface ItemTypes{
    id:number,
    name:string,
    link:string
}


const MenuItems:ItemTypes[] = [
    {id:1,name:"Home", link:"/"},
    {id:2,name:"Work", link:"/work"},
    {id:3,name:"Contact", link:"/contact"},
]


export default function Menu() {
    const [open, setOpen] = useState<boolean>(false);
    const menuRef = useRef(null);
    
    useGSAP(() => {
        gsap.to(menuRef.current, {
            yPercent: open ? -50 : 0,
            duration: 0.5,
            ease: "power3.inOut"
        });
    }, [open]);




    return (
        <>
            <div className={styles.menu_btn} onClick={() => setOpen(!open)}>
                <div ref={menuRef} className={styles.text_wrapper}>
                    <span className={styles.menu_text}>Menu</span>
                    <span className={styles.menu_text}>Close</span>
                </div>
            </div>
            <div className={`${styles.menu_box} ${open ? styles.open : null}`}>
                <ul className={styles.menu_list}>
                    {MenuItems.map((item:ItemTypes,index:number)=>(
                        <MenuItem key={index} data={item}/>
                    ))}
                </ul>
            </div>
        </>
    )
}