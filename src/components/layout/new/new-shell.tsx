"use client";

import React from "react";
import Sidebar from "@/components/layout/new/sidebar";
import Header from "@/components/layout/new/header";
import MainComponentWrapper from "@/components/layout/new/main-component-wrapper";


export default function NewShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-background h-screen">
            <div className="flex h-screen w-full text-foreground">
                <Sidebar />
                <div className="flex flex-col flex-1 min-w-0 h-screen">
                    <Header />
                    <MainComponentWrapper>{children}</MainComponentWrapper>
                </div>
            </div>
        </div>
    );
}