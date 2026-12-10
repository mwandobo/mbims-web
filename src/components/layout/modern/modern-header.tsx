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
import LogoComponent from "@/components/logo/logo.component";

function ModernHeader() {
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
        <nav className="w-full h-16 flex-shrink-0 flex items-center justify-between md:justify-end px-2 bg-header-bg text-header-text">
            {/* Mobile only: hamburger + logo (desktop logo lives in the sidebar) */}
            <div className="flex items-center md:hidden">
                <button onClick={toggleSideBar} className="me-3">
                    {isSideBarHidden ? (
                        <Menu size={32} strokeWidth={2} className="text-header-text/70" />
                    ) : (
                        <X size={32} strokeWidth={2} className="text-header-text" />
                    )}
                </button>
                <LogoComponent />
            </div>

            <div className="flex items-center justify-end gap-2 me-4">
                <ThemeSwitcherComponent />
                <NotificationComponent />
                <ProfileDropdown
                    user={currentUser}
                    handleLogout={handleLogout}
                />
            </div>
        </nav>
    );
}

export default ModernHeader;