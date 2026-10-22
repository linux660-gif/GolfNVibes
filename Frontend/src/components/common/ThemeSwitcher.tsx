import { useState } from 'react';
// import { useTheme } from '../../context/ThemeContext';
// import type { Theme } from '../../types/theme';
// import { DarkThemeToggle } from 'flowbite-react';
import { AiFillMoon } from 'react-icons/ai';
import { CiLight } from "react-icons/ci";

export const ThemeSwitcher = () =>{
    const [isOn, setIsOn] = useState<boolean>(false)
    // const [theme, setTheme] = useTheme();

    // const handleTheme = (theme: Theme) =>{
    //     setIsOn(!isOn);
    //     setTheme(theme);
        
    // }

    return(
    <div className='grid gap-4'>

          <div  onClick={() => setIsOn(!isOn)}> 
        {isOn ? (
            <AiFillMoon className='text-white' />
        ): (
            <CiLight className='text-white' />
        )}   
        </div>
    </div>
    )
}