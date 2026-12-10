"use client";

import React, {useContext} from "react";

import ClassicShell from "@/components/layout/old/classic-shell";
import {GlobalContext} from "@/context/GlobalContext";
import ModernShell from "@/components/layout/modern/modern-shell";


export default function AppShell({ children }: { children: React.ReactNode }) {
    const { state } = useContext(GlobalContext);

    return state.layout === "modern"
        ? <ModernShell>{children}</ModernShell>
        : <ClassicShell>{children}</ClassicShell>;
}