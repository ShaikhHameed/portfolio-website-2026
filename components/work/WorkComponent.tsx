'use client';
import { horizontalLoop } from '@/utils/gsap.horizontalloop';
import styles from './work.module.css';
import gsap, { Draggable, InertiaPlugin, Observer } from 'gsap/all';
import { useGSAP } from '@gsap/react';
import { useRef, useState } from 'react';
import WorkInfo from './WorkInfo';
import { workData, WorkDataType } from '@/data/work';
import Image from 'next/image';

gsap.registerPlugin(Draggable, InertiaPlugin, Observer);
export default function WorkComponent() {
    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
    const [activeWork,setActiveWork] = useState<WorkDataType|null>(null);
    const workBlur = useRef(null);
    const [openInfo,setOpenInfo] = useState<boolean>(false);

    const closeInfo = ()=>{
        setOpenInfo(false);
    }

    const openWorkModal =(data:WorkDataType)=>{
        setOpenInfo(true);
        setActiveWork(data);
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
                {workData.map((item, index) => (
                    <div onClick={()=>openWorkModal(item)} key={index} ref={el => slidesRef.current[index] = el} className={styles.work_item}>
                        <div className={styles.work_item_ctrl}>
                            <div className={styles.work_box}>
                                <div className={styles.work_img_box}>
                                    <Image width={item.image.width} height={item.image.height} src={item.image.src}
                                        className={styles.work_img} alt='imgae' />
                                </div>
                            </div> 
                            <div className={styles.work_item_info}>
                                <h2 className={styles.work_item_info_title}>{item.name}</h2>
                                <h3 className={styles.work_item_info_stitle}>{item.role}</h3>
                            </div>
                        </div>
                    </div>
                ))}

            </div>
            <WorkInfo open={openInfo} closeInfo={closeInfo} data={activeWork}/>

            <div ref={workBlur} className={styles.work_blur}></div>
        </>
    )
}