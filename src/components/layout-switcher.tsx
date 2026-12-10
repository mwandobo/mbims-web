"use client";

import React, { useContext } from "react";
import { GlobalContext } from "@/context/GlobalContext";

export default function LayoutSwitcher() {
    const { state, dispatch } = useContext(GlobalContext);
    const isModern = state.layout === "modern";

    const toggle = () =>
        dispatch({ type: "SET_LAYOUT", payload: isModern ? "classic" : "modern" });

    return (
        <div className="flex items-center justify-between gap-6 rounded-lg border border-button-border p-4">
            <div className="space-y-1">
                <label
                    id="layout-switch-label"
                    className="block text-sm font-medium "
                >
                    Modern layout
                </label>
                <p id="layout-switch-desc" className="text-sm ">
                    Use the redesigned sidebar and logo. Turn off to go back to the
                    classic layout.
                </p>
                <p className="text-xs font-medium ">
                    Currently using: {isModern ? "Modern" : "Classic"}
                </p>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={isModern}
                aria-labelledby="layout-switch-label"
                aria-describedby="layout-switch-desc"
                onClick={toggle}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-offset-2 focus-visible:ring-button-border
                            ${isModern ? "bg-blue-600" : "bg-gray-300 dark:bg-gray-600"}`}
            >
                <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform
                                ${isModern ? "translate-x-[22px]" : "translate-x-0.5"}`}
                />
            </button>
        </div>
    );
}