
'use client';

import Link from "next/link";
import styles from './menu.module.css';
import { ItemTypes } from "./Menu";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap, { SplitText } from "gsap/all";

gsap.registerPlugin(SplitText);

export default function MenuItem({ data }: { data: ItemTypes }) {
    const LinkBox = useRef<HTMLDivElement | null>(null);
    const LinkItemUp = useRef<HTMLDivElement | null>(null);
    const LinkItemDown = useRef<HTMLDivElement | null>(null);

    const splitUp = useRef<SplitText | null>(null);
    const splitDown = useRef<SplitText | null>(null);

    useGSAP(() => {
        splitUp.current = new SplitText(LinkItemUp.current, {
            type: "chars"
        });

        splitDown.current = new SplitText(LinkItemDown.current, {
            type: "chars"
        });

        gsap.set(splitUp.current.chars, { y: 0 });
        gsap.set(splitDown.current.chars, { y: 40 });

        return () => {
            splitUp.current?.revert();
            splitDown.current?.revert();
        };

    }, { scope: LinkBox });

    const handleMouseEnter = () => {
        gsap.to(splitUp.current?.chars, {
            y: -40,
            duration: 0.5,
            stagger: 0.05,
            ease: "power1.inOut",
            overwrite: true
        });

        gsap.to(splitDown.current?.chars, {
            y: -40,
            duration: 0.5,
            stagger: 0.05,
            ease: "power1.inOut",
            overwrite: true
        });
    };

    const handleMouseLeave = () => {
        gsap.to(splitUp.current?.chars, {
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power1.inOut",
            overwrite: true
        });

        gsap.to(splitDown.current?.chars, {
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: "power1.inOut",
            overwrite: true
        });
    };

    return (
        <Link href={data.link}>
            <div
                ref={LinkBox}
                className={styles.link_box}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
            >
                <div
                    ref={LinkItemUp}
                    className={styles.link_box_item}
                >
                    {data.name}
                </div>

                <div
                    ref={LinkItemDown}
                    className={styles.link_box_item}
                >
                    {data.name}
                </div>
            </div>
        </Link>
    );
}
