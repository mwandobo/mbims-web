"use client";

import React from "react";
import ClassicHeader from "./classic-header";
import ClassicSidebar from "./classic-sidebar";
import Footer from "@/components/footer/footer.component";
import ClassicMainComponentWrapper from "@/components/layout/old/classic-main-component-wrapper";


export default function ClassicShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-background min-h-screen">
            <div className="flex flex-col min-h-screen">
                <ClassicHeader />
                <div className="flex flex-1 flex-col md:flex-row w-full text-foreground">
                    <ClassicSidebar />
                    <ClassicMainComponentWrapper>{children}</ClassicMainComponentWrapper>
                </div>
                <Footer />
            </div>
        </div>
    );
}