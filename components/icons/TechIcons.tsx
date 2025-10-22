
import React from 'react';

export const ReactIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="-11.5 -10.23174 23 20.46348" xmlns="http://www.w3.org/2000/svg" {...props}>
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
    </svg>
);

export const TypeScriptIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-2.188-4.5H4.25l5.375 11h2.25l5.375-11h-2.188l-2.188 4.5h-4.688z"/>
    </svg>
);

export const NodeJsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.443 23.5c-.248 0-.47-.134-.596-.358L.47 2.858C.324 2.604.346 2.296.528 2.07.712 1.842 1.02 1.77 1.296 1.88L23.47 11.88c.277.11.45.39.43.69-.02.3-.23.558-.51.64l-8.736 2.58L12.98 23.3c-.07.245-.26.43-.51.5-.01 0-.02.01-.027.01zM3.48 4.11l9.31 16.14.01-6.14-7.51-2.22-1.81-7.78z"/>
    </svg>
);

export const TailwindIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12.001,4.529c-0.45,0-0.886,0.179-1.207,0.5l-6.511,6.511c-0.668,0.668-0.668,1.755,0,2.423l6.511,6.511c0.322,0.322,0.758,0.5,1.207,0.5s0.886-0.179,1.207-0.5l6.511-6.511c0.668-0.668,0.668-1.755,0-2.423l-6.511-6.511C12.886,4.708,12.45,4.529,12.001,4.529z M12.001,6.347c0.124,0,0.247,0.048,0.339,0.141l6.511,6.511c0.186,0.186,0.186,0.491,0,0.677l-6.511,6.511c-0.186,0.186-0.491,0.186-0.677,0l-6.511-6.511c-0.186-0.186-0.186-0.491,0-0.677l6.511-6.511C11.754,6.395,11.877,6.347,12.001,6.347z"/>
    </svg>
);

export const GraphQLIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm-1.5-1.5h3v-19h-3v19zm-3.5-3.5h3v-13h-3v13zm-3-3h3v-7h-3v7zm13-7v7h3v-7h-3zm3 10h-3v3h-10v-3h-3v-1h3v-1h10v1h3v1z"/>
    </svg>
);

export const NextJsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.12 15.61l-3.38-5.85h-1.5v5.85H4V6.39h4.31c2.14 0 3.5.99 3.5 2.87 0 1.25-.66 2.19-1.74 2.58l3.01 5.77h-2.08zm-4.88-7.58v-2.1h1.5c1.04 0 1.54.49 1.54 1.15 0 .62-.43 1.02-1.47 1.02h-1.57z"/>
    </svg>
);

// FIX: Moved GenericIcon from data/skills.ts to this .tsx file to handle JSX correctly.
// Placeholder icon if specific ones are not available
export const GenericIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z"/></svg>
);
