"use client";

import React from "react";
import Header from "./header";
import Sidebar from "./sidebar";
import MainComponentWrapper from "@/components/main-component-wrapper";
import Footer from "@/components/footer/footer.component";


export default function OldShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-background min-h-screen">
            <div className="flex flex-col min-h-screen">
                <Header />
                <div className="flex flex-1 flex-col md:flex-row w-full text-foreground">
                    <Sidebar />
                    <MainComponentWrapper>{children}</MainComponentWrapper>
                </div>
                <Footer />
            </div>
        </div>
    );
}