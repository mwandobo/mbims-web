"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useGlobalContextHook } from "@/hooks/useGlobalContextHook";
import ProfileDropdown from "@/components/dropdown/profile-dropdown.component";
import NotificationComponent from "@/components/notification/notification-component";
import { Menu, X } from "lucide-react";
import {
    getValueFromLocalStorage,
    removeValueFromLocalStorage,
} from "@/utils/local-storage.util";
import ThemeSwitcherComponent from "@/components/header/theme-switcher-component";
import Logo from "@/components/logo/logo.component";

function ClassicHeader() {
    const router = useRouter();
    const token = getValueFromLocalStorage("token") || "";
    const { state, dispatch } = useGlobalContextHook();
    const { currentUser, isSideBarHidden } = state;

    useEffect(() => {
        const userInfo = token
            ? JSON.parse(getValueFromLocalStorage("user"))
            : null;
        if (userInfo) {
            dispatch({ type: "SET_CURRENT_USER", payload: userInfo });
        }
    }, []);

    const handleLogout = () => {
        try {
            removeValueFromLocalStorage("user");
            removeValueFromLocalStorage("token");
            router.push("/login");
        } catch (error) {
            console.error("Error during logout:", error);
        }
    };

    const toggleSideBar = () => {
        dispatch({
            type: "UPDATE_HIDE_SIDEBAR",
            payload: !isSideBarHidden,
        });
    };

    return (
        <nav className="w-full flex justify-between p-2 py-3 bg-header-bg text-header-text">
            <div className="flex items-center md:ps-8">
                <button onClick={toggleSideBar} className="me-3 md:hidden">
                    {isSideBarHidden ? (
                        <Menu size={32} strokeWidth={2} className="text-header-text/70" />
                    ) : (
                        <X size={32} strokeWidth={2} className="text-header-text" />
                    )}
                </button>

                <Logo />
            </div>

            <div className="flex items-center justify-end gap-2 me-4">
                <ThemeSwitcherComponent />
                <NotificationComponent />
                <ProfileDropdown user={currentUser} handleLogout={handleLogout} />
            </div>
        </nav>
    );
}

export default ClassicHeader;