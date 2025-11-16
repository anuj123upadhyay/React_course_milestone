import React from 'react';
import reactSvg from './assets/react.svg';

export default function Header( props: { title:string}) {
    return(
        <div className="flex gap-2 items-center">
            <img 
            src={reactSvg} 
            alt="Logo" 
            className="w-10 h-10"
            style={{animation : "spin 2s infinite linear"}} />
            <h2 className="text-center text-xl">{props.title}</h2>
        </div>
    )
}