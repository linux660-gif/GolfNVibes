import React, { useState, useEffect, createContext, useContext } from 'react'
import type { Theme, ThemeContextType } from '../types/theme';




const ThemeContext = createContext<ThemeContextType | undefined> (undefined);

export const ThemeProvider = ({children}:{children:React.ReactNode }) => {

    const [theme, setThemeState] = useState<Theme>(()=> {
        return (localStorage.getItem('app-theme') as Theme) || 'system';
    });

    useEffect(() => {
        const root = window.document.documentElement;

        root.classList.remove('light', 'dark');

        if (theme == 'system'){
            const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark';

            root.classList.add(systemTheme);
            return;
        }

        root.classList.add(theme)

    },[theme]);

    const setTheme = (newTheme: Theme ) =>{
        localStorage.setItem('app-theme', newTheme);
        setThemeState(newTheme)
    }

    return (
        <ThemeContext.Provider value ={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}


// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () =>{
    const context = useContext(ThemeContext);

    if(!context){
        throw new Error('useTheme must be used with a ThemeProvider')
        
    }
    return context
}





