'use client';
import { useEffect, useRef, useState } from 'react';
import styles from './contact.module.css';
import { useGSAP } from '@gsap/react';
import gsap,{SplitText} from 'gsap/all';
import ContactFooter from './ContactFooter';

gsap.registerPlugin(SplitText);

export default function ContactComponent() {
    const elemAnimated = useRef<(HTMLSpanElement|null)[]>([]);
    const LetsConnectTitle = useRef<HTMLHeadingElement|null>(null);
    const [count,setCount] = useState<number>(0);

    useEffect(()=>{
        const handleClick = ()=>{
            setCount(prev =>prev+1);
        }
        document.addEventListener('click', handleClick);
        return ()=> document.removeEventListener('click', handleClick);
    });

    useGSAP(()=>{
        if(!elemAnimated.current) return;

        gsap.fromTo(elemAnimated.current,{
            y:100,
            rotateZ:0,
            transformOrigin:"bottom left"
        },{
            y:0,
            rotateZ:0,
            duration:1.5,
            stagger:0.1,
            delay:0.5,
            ease:"circ.inOut",
        });

        if(!LetsConnectTitle.current) return;
        gsap.fromTo(LetsConnectTitle.current,{opacity:0},{opacity:1, duration:2, ease:'power4.inOut', delay:1.2});

    },{dependencies:[count], revertOnUpdate:true});

    return (
        <>
            <div className="container mx-auto pt-20 px-4 md:px-0">
                <div className="grid grid-cols-1 md:grid-cols-5">
                    <div className="col-span-2">
                        <h1 ref={LetsConnectTitle} className={styles.contact_title}>Let's Connect</h1>
                    </div>
                    <div className="col-span-2">
                        <div className={`${styles.contact_group} mt-2`}>
                            <div className={styles.contact_item}><span ref={(el)=>(elemAnimated.current[0]=el)}>hamidkshaikh@gmail.com</span></div>
                            <div className={styles.contact_item}><span ref={(el)=>(elemAnimated.current[1]=el)}>+91 9150830564</span></div>
                        </div>

                        <div className={styles.contact_group}>
                            <div className={styles.contact_item}><span ref={(el)=>(elemAnimated.current[2]=el)}>LinkedIN</span></div>
                            <div className={styles.contact_item}><span ref={(el)=>(elemAnimated.current[3]=el)}>Github</span></div>
                            <div className={styles.contact_item}><span ref={(el)=>(elemAnimated.current[4]=el)}>Resume</span></div>
                        </div>
                    </div>
                </div>
            </div>

            <ContactFooter/>
        </>
    )
}