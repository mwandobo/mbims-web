"use client";

import React from "react";
import ModernSidebar from "@/components/layout/modern/modern-sidebar";
import ModernHeader from "@/components/layout/modern/modern-header";
import ModernMainComponentWrapper from "@/components/layout/modern/modern-main-component-wrapper";



export default function ModernShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-background h-screen">
            <div className="flex h-screen w-full text-foreground">
                <ModernSidebar />
                <div className="flex flex-col flex-1 min-w-0 h-screen">
                    <ModernHeader />
                    <ModernMainComponentWrapper>{children}</ModernMainComponentWrapper>
                </div>
            </div>
        </div>
    );
}