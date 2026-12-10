"use client";

import React from "react";

interface Props {
    children: React.ReactNode;
}

function ModernMainComponentWrapper({ children }: Props) {
    return (
        <div className="flex-1 min-w-0 min-h-0 bg-main-bg">
            <div className="bg-main-content-bg text-foreground p-3 w-full h-full overflow-auto">
                {children}
            </div>
        </div>
    );
}

export default ModernMainComponentWrapper;