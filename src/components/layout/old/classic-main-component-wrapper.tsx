"use client";

import React from "react";
import { useGlobalContextHook } from "@/hooks/useGlobalContextHook";
import { ArrowLeftFromLine, ArrowRightFromLine } from "lucide-react";

interface Props {
    children: React.ReactNode;
}

function ClassicMainComponentWrapper({ children }: Props) {
    const { state, dispatch } = useGlobalContextHook();
    const { isSideBarHidden } = state;

    const toggleSideBar = () => {
        dispatch({ type: "UPDATE_HIDE_SIDEBAR" });
    };

    return (
        <div className="md:flex w-full flex-col relative">
            <button
                onClick={toggleSideBar}
                className="hidden md:inline-flex absolute top-3 left-3 z-10
               h-8 w-8 items-center justify-center rounded-md
               bg-transparent text-button-text/60
               hover:bg-button-hover-bg/60 hover:text-button-text
               focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-button-border
               transition-colors"
                aria-label={isSideBarHidden ? "Show sidebar" : "Hide sidebar"}
                title={isSideBarHidden ? "Show sidebar" : "Hide sidebar"}
            >
                {isSideBarHidden ? (
                    <ArrowRightFromLine size={18} strokeWidth={1.75} />
                ) : (
                    <ArrowLeftFromLine size={18} strokeWidth={1.75} />
                )}
            </button>

            <div className="bg-main-bg p-2 md:w-[75vw] lg:w-full">
                <div
                    className="bg-main-content-bg text-foreground border border-main-content-border
                                p-3 w-full h-[88.3vh] overflow-auto rounded-md"
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

export default ClassicMainComponentWrapper;