"use client"

import { ArrowLeftFromLine } from 'lucide-react'
import React from 'react'
import SidebarItem from '@/components/sidebar/item' // wherever ./item lives
import {useGlobalContextHook} from "@/hooks/useGlobalContextHook";
import {checkPermissions} from "@/utils/check-permissions";
import Logo from "@/components/logo/logo.component";
import {items} from "../sidebar-items";

function Sidebar() {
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
                w-64 h-screen
                transition-transform duration-300 ease-in-out
                overflow-hidden
                ${collapsed ? "-translate-x-full" : "translate-x-0"}

                md:relative md:flex-shrink-0 md:translate-x-0
                md:w-56 lg:w-64
            `}
        >
            <div className="flex flex-col h-full w-full bg-sidebar-bg text-sidebar-text">
                <div className="h-16 flex-shrink-0 flex items-center justify-between px-4">
                    <Logo />
                    <button onClick={toggleSideBar} className="md:hidden">
                        <ArrowLeftFromLine size={28} className="text-gray-400" strokeWidth={2}/>
                    </button>
                </div>

                <div className="flex-1 min-h-0 flex flex-col pt-2 pb-4 px-2 scrollbar-thin overflow-y-auto overflow-x-hidden">
                    {items.map(
                        (item) =>
                            checkPermissions(item?.permission) && (
                                <SidebarItem key={item.path} item={item}/>
                            )
                    )}
                </div>
            </div>
        </div>
    )
}

export default Sidebar