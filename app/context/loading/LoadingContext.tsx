'use client';
import { countToN } from "@/utils/counter";
import React, { createContext, useContext, useEffect, useState } from "react"

interface Loadingtype {
    loaded:boolean,
    LoadNumber:number
}


const LoadingContext = createContext<Loadingtype | undefined>(undefined);

export default function LoadingContextProvider({children}:{children:React.ReactNode}){
    const [loaded,setLoaded] = useState<boolean>(false);
    const [LoadNumber,setLoadNumber] = useState<number>(0);
    useEffect(()=>{
        countToN(100,3,(num:number)=>{
            setLoadNumber(num);
            if(num===100){
                setLoaded(true);
            }
        })
    },[]);
    return (
        <LoadingContext.Provider value={{loaded,LoadNumber}}>{children}</LoadingContext.Provider>
    )
}

export const useLoading = ()=>{
    const context = useContext(LoadingContext);
    if(!context){
        throw new Error("Context not found.");
    }
    return context;
}