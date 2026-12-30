'use client';
import { useGSAP } from '@gsap/react';
import styles from './contact.module.css';
import gsap from 'gsap/all';
import { useRef } from 'react';
import { useClick } from '@/app/context/test/ClickTestContext';

export default function ContactFooter(){
    const currentYear = new Date().getFullYear();
    const ContactFooter = useRef<HTMLDivElement|null>(null);
    const ContactBlur = useRef<HTMLDivElement|null>(null);

    const {count} = useClick();

    useGSAP(()=>{
        gsap.fromTo(ContactFooter.current,{opacity:0},{opacity:1, duration:1.5, delay:2, ease:"power4.inOut"});
        gsap.fromTo(ContactBlur.current,{opacity:0,},{opacity:1, duration:1.5, delay:3, ease:"power4.inOut"});
    },{dependencies:[count], revertOnUpdate:true});
    
    return (
        <>
            
            <div ref={ContactFooter} className={styles.contact_footer}>
                <div className={styles.footer_year}>@{currentYear??'2027'}</div>
                <div className={styles.footer_title}>Shaikh Hameed Kamal</div>
            </div>

            <div ref={ContactBlur} className={styles.contact_footer_blur}></div>
        </> 
    )
}