"use client";

import React from "react";


import OldShell from "@/components/layout/old/old-shell";
import NewShell from "@/components/layout/new/new-shell";

const LAYOUT = process.env.NEXT_PUBLIC_LAYOUT ?? "new";

export default function AppShell({ children }: { children: React.ReactNode }) {
    return LAYOUT === "old"
        ? <OldShell>{children}</OldShell>
        : <NewShell>{children}</NewShell>;
}