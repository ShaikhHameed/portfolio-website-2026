'use client';
import { createContext, useContext, useEffect, useState } from "react";

interface ClickTestType{
    count:number,
}

const ClickContext = createContext<ClickTestType|null>(null);

export default function ClickContextProvider({children}:{children:React.ReactNode}){
    const [count,setCount] = useState<number>(0);

    useEffect(()=>{
        const handleClick =()=>{
            setCount(prev=>prev+1);
        }
        document.addEventListener('click',handleClick);
        return ()=>document.removeEventListener('click', handleClick);
    },[]);

    return (
        <>
            <ClickContext.Provider value={{count}}>{children}</ClickContext.Provider>
        </>
    )
}

export const useClick =()=>{
    const context = useContext(ClickContext);
    if(!context){
        throw new Error("context not found");
    }
    return context;
}