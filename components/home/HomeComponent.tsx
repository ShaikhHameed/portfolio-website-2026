'use client';
import Link from 'next/link';
import styles from './home.module.css';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import gsap, { SplitText } from 'gsap/all';

gsap.registerPlugin(SplitText)

export default function HomeComponent() {
    const BannerTitle = useRef(null);

    useGSAP(() => {
        if (!BannerTitle.current) return;
        let bandST = new SplitText(BannerTitle.current, {type:"chars", charsClass:"bandChar"}); 
        
        gsap.from('.bandChar', {
            rotationX: 90,
            y: -100,
            stagger: 0.05,
            duration: 4,
            ease: 'elastic(1.8, 1.5)'
        })
    

    },{});

    return (
        <>
            <section className={styles.hero_banner}>
                <div className={styles.hero_control}>
                    <h1 ref={BannerTitle}>Shaikh Hameed Kamal</h1>
                    <h2>Full Stack Software Developer</h2>
                </div>
                <div className={styles.hero_location_container}>
                    <div className={styles.hero_location}><span>Mumbai, India</span> <span>19.182755° N, 72.840157°
                        E</span></div>
                </div>
            </section>
        </>
    )
}