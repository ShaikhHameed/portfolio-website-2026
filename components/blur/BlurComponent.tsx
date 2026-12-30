'use client';
import { useGSAP } from '@gsap/react'
import styles from './blur.module.css'
import gsap from 'gsap/all'
import { useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLoading } from '@/app/context/loading/LoadingContext';

// gsap.registerPlugin()

export default function BlurComponent() {
    const {loaded} = useLoading();
    const pathname = usePathname();
    const isHome = pathname ==='/';
    const ColorBlur = useRef(null);
    const WhiteBlue = useRef(null);

    useGSAP(() => {
        if(loaded) return;
        gsap.set(ColorBlur.current, {
            scale: 0.15
        });
        gsap.to(ColorBlur.current, {
            scale: () => gsap.utils.random(0.1, 0.28),
            duration: () => gsap.utils.random(0.6, 2.5),
            rotation: () => gsap.utils.random(-360, 360),
            repeat: -1,
            yoyo: true,
            repeatRefresh: true,
            ease: "sine.inOut"
        });
    }, {
        dependencies:[loaded]
    });

    useGSAP(()=>{
        if(!loaded) return;
        gsap.killTweensOf(ColorBlur.current);
        gsap.to(ColorBlur.current,{
            scale: () => isHome?gsap.utils.random(0.7, 1):0,
            duration: isHome?()=>gsap.utils.random(1.5, 2):1,
            rotation: isHome?() => gsap.utils.random(-360, 360):0,
            delay:isHome?0:1,
            opacity:isHome?1:0,
            overwrite: 'auto',
            repeat: -1,
            repeatRefresh: true,
            ease: "sine.inOut"
        })
    },{
        dependencies:[loaded],
        revertOnUpdate:true,
    })

    return null; (
        <>
            <div className={styles.blur_container}>
                {/* <div ref={WhiteBlue} className={`${styles.radial_blur} ${styles.blur}`}></div> */}
                <div ref={ColorBlur} className={`${styles.colour_blur} ${styles.blur}`}></div>
            </div>
        </>
    )
}