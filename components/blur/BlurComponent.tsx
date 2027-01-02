'use client';
import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useLoading } from '@/app/context/loading/LoadingContext';
import styles from './blur.module.css';

gsap.registerPlugin(useGSAP);

export default function BlurComponent() {
    const { loaded } = useLoading();
    const pathname = usePathname();
    const isHome = pathname === '/';
    const colorBlur = useRef(null);
    const WhiteBlue = useRef(null);

    useGSAP(() => {
        const el = colorBlur.current;
        gsap.killTweensOf(el); // stop whatever was running before

        // 1. Loading animation
        if (!loaded) {
            gsap.set(el, { scale: 0.15 });
            gsap.to(el, {
                scale: () => gsap.utils.random(0.3, 0.5),
                rotation: () => gsap.utils.random(-360, 360),
                duration: () => gsap.utils.random(2, 5),
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                repeatRefresh: true,
            });
            return;
        }

        // 2. Other pages: scale down and fade out
        if (!isHome) {
            gsap.to(el, {
                scale: 0,
                opacity: 0,
                duration: 0.5,
                ease: 'power2.inOut',
            });
            return;
        }

        // 3. Home page: grow in, then keep breathing
        gsap.timeline({ delay: 1 })
            .to(el, {
                scale: 1,
                opacity: 1,
                duration: 1.5,
                ease: 'sine.inOut',
            })
            .to(el, {
                scale: () => gsap.utils.random(1.2, 1.6),
                rotation: () => gsap.utils.random(-360, 360),
                duration: () => gsap.utils.random(1.5, 2),
                ease: 'sine.inOut',
                repeat: -1,
                yoyo: true,
                repeatRefresh: true,
            });
    }, { dependencies: [loaded, isHome] });

    return (
        <div className={styles.blur_container}>
            <div ref={WhiteBlue} className={`${styles.radial_blur} ${styles.blur}`}></div>
            <div ref={colorBlur} className={`${styles.colour_blur} ${styles.blur}`} />
        </div>
    );
}