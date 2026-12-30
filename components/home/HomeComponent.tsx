'use client';
import styles from './home.module.css';
import { useGSAP } from '@gsap/react';
import { useEffect, useRef, useState } from 'react';
import gsap, { SplitText, MotionPathPlugin } from 'gsap/all';

gsap.registerPlugin(SplitText, MotionPathPlugin);

export default function HomeComponent() {
    const [count, setCount] = useState<number>(0);

    const BannerTitle = useRef<HTMLHeadingElement>(null);
    const BannerSubtitle = useRef<HTMLHeadingElement>(null);
    const LocationElm = useRef<(HTMLSpanElement|null)[]>([]);

    useEffect(() => {
        const handleClick = () => {
            setCount(prev => prev + 1);
        }
        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    useGSAP(() => {
        if (!BannerTitle.current) return;
        let HeroWords = new SplitText(BannerTitle.current, { type: "words", wordsClass: "heroWords" });
        const split = new SplitText(BannerSubtitle.current, {
            type: 'chars',
            charsClass: 'subtitle-char',
        });

        const chars = split.chars;
        const radius = 150;
        const totalAngle = 60;
        const angleStep = totalAngle / (chars.length - 1);
        const startAngle = -totalAngle / 2;

        chars.forEach((char, index) => {
            const angle = startAngle + index * angleStep;
            const radian = angle * (Math.PI / 180);

            const x = radius * Math.sin(radian);
            const y = radius * (1 - Math.cos(radian));

            gsap.set(char, {
                x: x,
                y: y,
            });
        });

        gsap.to(chars, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1.8,
            ease: 'power4.inOut',
        });

        gsap.fromTo(BannerSubtitle.current, {
            opacity: 0,
            y: 30,
        }, {
            opacity: 1,
            y: 0,
            duration: 1.5,
            ease: "power4.inOut"
        })

        gsap.fromTo(HeroWords.words, {
            y: "100%",
            opacity: 0,
            rotateX: 50,
        }, {
            y: 0,
            rotateX: 0,
            opacity: 1,
            duration: 1.5,
            stagger: 0.1,
            delay: 0.4,
            overwrite: true,
            ease: "circ.inOut",
        });

        gsap.fromTo(LocationElm.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'power4.inOut', duration: 1.5, stagger: 0.1, delay: 1.5 });
                

        return () =>{ HeroWords.revert(); split.revert();};

    }, { dependencies: [count], revertOnUpdate: true });

    return (
        <>
            <section className={styles.hero_banner}>
                <div className={styles.hero_control}>
                    <h1 className={styles.hero_title}><span ref={BannerTitle}>Shaikh Hameed Kamal</span></h1>
                    <h2 ref={BannerSubtitle}>Full Stack Software Developer</h2>
                </div>
                <div className={styles.hero_location_container}>
                    <div className={`${styles.hero_location} overflow-hidden`}>
                        <span className={styles.location_lg} ref={(el)=>(LocationElm.current[0]=el)}>Mumbai, India</span> 
                        <span className={styles.location_sm} ref={(el)=>(LocationElm.current[1]=el)}>19.182755° N, 72.840157°E</span>
                    </div>
                </div>
            </section>
        </>
    )
}