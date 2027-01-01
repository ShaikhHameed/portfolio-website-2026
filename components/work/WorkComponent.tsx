'use client';
import { horizontalLoop } from '@/utils/gsap.horizontalloop';
import styles from './work.module.css';
import gsap, { Draggable, InertiaPlugin, Observer } from 'gsap/all';
import { useGSAP } from '@gsap/react';
import { useRef, useState } from 'react';
import WorkInfo from './WorkInfo';
import { useClick } from '@/app/context/test/ClickTestContext';

gsap.registerPlugin(Draggable, InertiaPlugin, Observer);
export default function WorkComponent() {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
    const workBlur = useRef(null);
    const [openInfo,setOpenInfo] = useState<boolean>(false);

    const openworkInfo=()=>{
        setOpenInfo(true);
    }

    const closeInfo = ()=>{
        setOpenInfo(false);
    }

    useGSAP(()=>{
        if(!workBlur.current && wrapperRef.current) return;

        gsap.fromTo(wrapperRef.current,{opacity:0,y:150},{opacity:1,y:0,duration:1.5, delay:0.5,ease:"power4.inOut"});
        gsap.fromTo(workBlur.current,{opacity:0,y:-100},{opacity:1,y:0,duration:1.5,delay:1.5,ease:"power4.inOut"});

    },{});

    useGSAP(() => {
        const wrapper = wrapperRef.current;
        const boxes = slidesRef.current;

        const loop:any = horizontalLoop(boxes, {
            paused: true,
            draggable: true,
            center: true,
            ease: "power2.out"
        });

        Observer.create({
            target: wrapper,
            type: "wheel",
            preventDefault: true,

            onDown: () => {
                loop.next({
                    duration: 0.8,
                    ease: "power2.out"
                });
            },

            onUp: () => {
                loop.previous({
                    duration: 0.8,
                    ease: "power2.out"
                });
            }
        });

        window.addEventListener("keydown", (e) => {

            if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                loop.next({
                    duration: 0.8,
                    ease: "power2.out"
                });
            }

            if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                loop.previous({
                    duration: 0.8,
                    ease: "power2.out"
                });
            }

        });
    }, {});

    return (
        <>
            <div ref={wrapperRef} className={styles.work_slide_control}>
                {[0, 1, 2, 3, 4, 5, 6].map((item, index) => (
                    <div onClick={openworkInfo} key={item} ref={el => slidesRef.current[index] = el} className={styles.work_item}>
                        <div className={styles.work_item_ctrl}>
                            <div className={styles.work_box}>
                                <div className={styles.work_img_box}>
                                    <img src="https://img.magnific.com/free-photo/3d-abstract-wave-pattern-background_53876-104422.jpg?semt=ais_hybrid&w=740&q=80"
                                        className={styles.work_img} />
                                </div>
                            </div>
                            <div className={styles.work_item_info}>
                                <h2 className={styles.work_item_info_title}>Work One</h2>
                                <h3 className={styles.work_item_info_stitle}>Full Stack Development</h3>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
            <WorkInfo open={openInfo} closeInfo={closeInfo}/>

            <div ref={workBlur} className={styles.work_blur}></div>
        </>
    )
}