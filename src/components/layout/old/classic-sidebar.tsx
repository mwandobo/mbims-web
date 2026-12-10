"use client"

import { ArrowLeftFromLine } from 'lucide-react'
import React from 'react'
import SidebarItem from '@/components/sidebar/item' // wherever ./item lives
import {useGlobalContextHook} from "@/hooks/useGlobalContextHook";
import {checkPermissions} from "@/utils/check-permissions";
import {items} from "../sidebar-items";

function ClassicSidebar() {
    const {state, dispatch} = useGlobalContextHook()
    const {isSideBarHidden} = state
    const collapsed = isSideBarHidden

    const toggleSideBar = () => {
        dispatch({type: "UPDATE_HIDE_SIDEBAR"})
    }

    return (
        <div
            className={`
    fixed inset-y-0 left-0 z-40
    h-[89.9vh]
    transition-all duration-300 ease-in-out
    border-t border-sidebar-border

    /* clip only when expanded; collapsed must show flyouts */
    ${collapsed ? "overflow-visible" : "overflow-hidden"}

    w-64
    ${collapsed ? "-translate-x-full" : "translate-x-0"}

    md:relative md:flex-shrink-0 md:translate-x-0 md:opacity-100
    ${collapsed ? "md:w-16 md:min-w-16" : "md:w-56 lg:w-64"}
`}
        >
            <div className="h-full w-full bg-sidebar-bg text-sidebar-text">
                <div className="ms-4 mt-4 -mb-8 md:hidden">
                    <button onClick={toggleSideBar} className="mt-2">
                        <ArrowLeftFromLine size={32} className="text-gray-400" strokeWidth={2}/>
                    </button>
                </div>

                <div className={`h-full w-full ${collapsed ? "px-1" : "px-2"}`}>
                    <div
                        className={`
                            flex flex-col h-full w-full pt-10 pb-4 pe-2 scrollbar-thin
                            ${collapsed ? "overflow-visible" : "overflow-y-auto overflow-x-hidden"}
                          `}
                    >
                        {items.map(
                            (item) =>
                                checkPermissions(item?.permission) && (
                                    <SidebarItem key={item.path} item={item}/>
                                )
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ClassicSidebar