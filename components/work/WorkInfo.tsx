
'use client';

import styles from './workinfo.module.css';
import { LuExternalLink } from "react-icons/lu";
import { useGSAP } from '@gsap/react';
import gsap, { ScrollTrigger, SplitText } from 'gsap/all';
import { useRef } from 'react';
import { WorkDataType } from '@/data/work';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface InfoPropsType {
    open: boolean,
    closeInfo: () => void,
    data: WorkDataType | null
}

export default function WorkInfo({ open, closeInfo, data }: InfoPropsType) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const box = containerRef.current;
        if (!open || !box) return;

        box.scrollTop = 0;

        // Smooth wheel scrolling
        let targetScroll = box.scrollTop;

        const handleWheel = (e: WheelEvent) => {
            e.preventDefault();

            targetScroll += e.deltaY;

            targetScroll = gsap.utils.clamp(
                0,
                box.scrollHeight - box.clientHeight,
                targetScroll
            );
        };

        const smoothScroll = () => {
            const current = box.scrollTop;
            const difference = targetScroll - current;

            if (Math.abs(difference) < 0.5) {
                box.scrollTop = targetScroll;
                return;
            }

            box.scrollTop = current + difference * 0.12;
        };

        box.addEventListener('wheel', handleWheel, { passive: false });
        gsap.ticker.add(smoothScroll);

        // Title animations
        const titleElements = box.querySelectorAll(
            `.${styles.info_title}, .${styles.info_type}, .${styles.work_technology}, .${styles.visit_site}`
        );

        const paragraphs = box.querySelectorAll(
            `.${styles.work_info_content} p`
        );

        gsap.fromTo(
            titleElements,
            { opacity: 0, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                stagger: 0.15,
                delay: 0.3,
                ease: 'power3.out'
            }
        );

        let splitInstance: ReturnType<typeof SplitText.create> | null = null;
        let triggers: ScrollTrigger[] = [];

        if (paragraphs.length) {
            gsap.set(paragraphs, { opacity: 0 });

            gsap.delayedCall(0.7, () => {
                splitInstance = SplitText.create(paragraphs, {
                    type: 'lines',
                    mask: 'lines',
                    autoSplit: true,

                    onSplit: (self) => {
                        triggers.forEach((t) => t.kill());

                        gsap.set(self.lines, {
                            opacity: 0,
                            y: 20
                        });

                        gsap.set(paragraphs, { opacity: 1 });

                        const linesOf = (masks: Element[]) =>
                            masks.map((m) => m.firstElementChild);

                        triggers = ScrollTrigger.batch(self.masks, {
                            scroller: box,
                            start: 'top bottom-=20',

                            onEnter: (masks) => {
                                gsap.to(linesOf(masks), {
                                    opacity: 1,
                                    y: 0,
                                    duration: 0.6,
                                    stagger: 0.1,
                                    ease: 'power3.out',
                                    overwrite: true
                                });
                            }
                        });
                    }
                });
            });
        }

        return () => {
            box.removeEventListener('wheel', handleWheel);
            gsap.ticker.remove(smoothScroll);

            triggers.forEach((t) => t.kill());
            splitInstance?.revert();
        };

    }, {
        dependencies: [open],
        scope: containerRef,
        revertOnUpdate: true,
    });

    return (
        <div
            className={`${styles.work_info_container} ${open ? styles.active : ''}`}
            onClick={closeInfo}
        >
            <div
                ref={containerRef}
                className={styles.work_info_content_box}
                onClick={(e) => e.stopPropagation()}
            >
                <div className={styles.info_img_tab}>
                    <div className={styles.info_img_title_section}>
                        <div className={styles.info_title}>
                            {data?.name}
                        </div>

                        <div className={styles.info_type}>
                            {data?.domain}
                        </div>

                        <div className={styles.visit_site}>
                            {data?.link && (
                                <a href={data.link} target="_blank" rel="noopener noreferrer">
                                    Visit site <LuExternalLink size={18} />
                                </a>
                            )}
                        </div>
                    </div>

                    {data?.image && (
                        <Image
                            width={data.image.width}
                            height={data.image.height}
                            src={data.image.src}
                            className={styles.work_img}
                            alt={data.name || 'Project image'}
                        />
                    )}
                </div>

                <div className={styles.work_technology}>
                    {data?.technology?.split(',').map((item, index) => (
                        <span key={index}>{item}</span>
                    ))}
                </div>

                <div
                    className={styles.work_info_content}
                    dangerouslySetInnerHTML={{
                        __html: data?.description || ''
                    }}
                />
            </div>
        </div>
    );
}
