
'use client';

import styles from './workinfo.module.css';
import { LuExternalLink } from "react-icons/lu";
import { useGSAP } from '@gsap/react';
import gsap, { ScrollTrigger, SplitText } from 'gsap/all';
import { useRef } from 'react';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface InfoPropsType {
    open: boolean,
    closeInfo: () => void
}

export default function WorkInfo({ open, closeInfo }: InfoPropsType) {
    const containerRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const box = containerRef.current;
        if (!open || !box) return;

        // start from the top on every opening
        box.scrollTop = 0;

        const titleElements = box.querySelectorAll(
            `.${styles.info_title}, .${styles.info_type}, .${styles.visit_site}`
        );
        const paragraphs = box.querySelectorAll(`.${styles.work_info_content} p`);

        gsap.fromTo(
            titleElements,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.15, delay: 0.3, ease: 'power3.out' }
        );

        if (!paragraphs.length) return;

        // hide the paragraphs while the modal is entering
        gsap.set(paragraphs, { opacity: 0 });

        gsap.delayedCall(0.7, () => {
            let triggers: ScrollTrigger[] = [];

            SplitText.create(paragraphs, {
                type: 'lines',
                mask: 'lines',
                autoSplit: true,
                onSplit: (self) => {
                    // remove the old triggers if the text is split again (resize, font load)
                    triggers.forEach((t) => t.kill());

                    gsap.set(self.lines, { opacity: 0, y: 20 });
                    gsap.set(paragraphs, { opacity: 1 });

                    // each mask wraps one line
                    const linesOf = (masks: Element[]) => masks.map((m) => m.firstElementChild);

                    triggers = ScrollTrigger.batch(self.masks, {
                        scroller: box,
                        start: 'top bottom-=20',
                        onEnter: (masks) =>
                            gsap.to(linesOf(masks), {
                                opacity: 1,
                                y: 0,
                                duration: 0.6,
                                stagger: 0.1,
                                ease: 'power3.out',
                                overwrite: true,
                            }),
                    });
                },
            });
        });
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
                        <div className={styles.info_title}>Premium Work</div>
                        <div className={styles.info_type}>Full Stack Development</div>
                        <div className={styles.visit_site}>
                            Visit site <LuExternalLink size={18} />
                        </div>
                    </div>

                    <img
                        src="https://img.magnific.com/free-photo/3d-abstract-wave-pattern-background_53876-104422.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Premium Work"
                    />
                </div>

                <div className={styles.work_info_content}>
                    <p>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Recusandae ab quis tempora nesciunt, dolorum minus nemo
                        ex ea dignissimos suscipit culpa veritatis officia unde
                        nostrum iusto, cupiditate, provident asperiores repudiandae
                        illum consequuntur!
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        Distinctio sunt repellat mollitia blanditiis quis nulla
                        dolores quia officiis aliquid, modi fugiat veniam eos
                        provident iure dolorum atque, ad id commodi quo harum
                        voluptate. Quam dicta similique blanditiis accusamus quo
                        cupiditate officia impedit harum asperiores doloribus
                        consequuntur mollitia sit ipsum amet.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Recusandae ab quis tempora nesciunt, dolorum minus nemo
                        ex ea dignissimos suscipit culpa veritatis officia unde
                        nostrum iusto, cupiditate, provident asperiores repudiandae
                        illum consequuntur!
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        Distinctio sunt repellat mollitia blanditiis quis nulla
                        dolores quia officiis aliquid, modi fugiat veniam eos
                        provident iure dolorum atque, ad id commodi quo harum
                        voluptate. Quam dicta similique blanditiis accusamus quo
                        cupiditate officia impedit harum asperiores doloribus
                        consequuntur mollitia sit ipsum amet.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Recusandae ab quis tempora nesciunt, dolorum minus nemo
                        ex ea dignissimos suscipit culpa veritatis officia unde
                        nostrum iusto, cupiditate, provident asperiores repudiandae
                        illum consequuntur!
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        Distinctio sunt repellat mollitia blanditiis quis nulla
                        dolores quia officiis aliquid, modi fugiat veniam eos
                        provident iure dolorum atque, ad id commodi quo harum
                        voluptate. Quam dicta similique blanditiis accusamus quo
                        cupiditate officia impedit harum asperiores doloribus
                        consequuntur mollitia sit ipsum amet.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                        Recusandae ab quis tempora nesciunt, dolorum minus nemo
                        ex ea dignissimos suscipit culpa veritatis officia unde
                        nostrum iusto, cupiditate, provident asperiores repudiandae
                        illum consequuntur!
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                        Distinctio sunt repellat mollitia blanditiis quis nulla
                        dolores quia officiis aliquid, modi fugiat veniam eos
                        provident iure dolorum atque, ad id commodi quo harum
                        voluptate. Quam dicta similique blanditiis accusamus quo
                        cupiditate officia impedit harum asperiores doloribus
                        consequuntur mollitia sit ipsum amet.
                    </p>
                </div>
            </div>
        </div>
    );
}
