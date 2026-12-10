"use client";

import React, {useContext, useEffect, useState} from "react";
import {GlobalContext} from "@/context/GlobalContext";

type Theme = "brand" | "light" | "dark";

const IS_NEW_LAYOUT = process.env.NEXT_PUBLIC_LAYOUT === "old";

console.log(IS_NEW_LAYOUT);


function getCurrentTheme(): Theme {
    if (typeof document === "undefined") return "brand";
    const root = document.documentElement;
    if (root.classList.contains("dark")) return "dark";
    if (root.classList.contains("light")) return "light";
    return "brand";
}

function LogoComponent({ className = "h-10 w-auto" }: { className?: string }) {
    const [theme, setTheme] = useState<Theme>("brand");
    const { state } = useContext(GlobalContext);

    const LOGO_BY_THEME: Record<Theme, string> = {
        brand: state.layout === "modern" ? "/logo4.png" : "/logo2.png",
        light: "/logo.png",
        dark: "/logo.png",
    };


    useEffect(() => {
        setTheme(getCurrentTheme());

        const observer = new MutationObserver(() => setTheme(getCurrentTheme()));
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class"],
        });

        return () => observer.disconnect();
    }, []);

    return <img src={LOGO_BY_THEME[theme]} alt="logo" className={className} />;
}

export default LogoComponent;