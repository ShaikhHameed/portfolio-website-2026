'use client';

import { useLoading } from "@/app/context/loading/LoadingContext";
import { AnimatePresence, motion } from "motion/react";
import LoaderComponent from "./loader/LoaderComponent";

export default function GlobalLoaderComponent({ children }: { children: React.ReactNode }) {
    const { loaded } = useLoading();
    return (
        <>
            <AnimatePresence mode="wait">
                {!loaded ? (<motion.div
                    key="loader"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                >
                    <LoaderComponent />
                </motion.div>)
                    :
                    (
                        <motion.main
                            initial={{ opacity: 0 }}
                            animate={{ opacity: loaded ? 1 : 0 }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        >
                            {children}
                        </motion.main>
                    )
                }
            </AnimatePresence>



        </>

    )

}