import { useEffect, useRef } from "react";


export function useClickOutside(callback: () => void){

    const ref = useRef<HTMLDivElement | HTMLElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {

        if(ref.current && !ref.current.contains(event.target as Node)){
            callback();
        }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };

    }, [callback]);

    return ref;
}