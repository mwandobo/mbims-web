"use client";

import { Modal } from "antd";
import { ReactNode } from "react";

interface Props {
    open: boolean;
    title: string;
    onClose: () => void;
    toolbar?: ReactNode;
    children: ReactNode;
}

export default function AppDialog({ open, title, onClose, toolbar, children }: Props) {
    return (
        <Modal open={open} title={title} onCancel={onClose} footer={null} width={1100} centered>
            {toolbar && <div className="mb-3 flex justify-end">{toolbar}</div>}
            <div className="max-h-[70vh] overflow-y-auto overflow-x-hidden p-2">{children}</div>
        </Modal>
    );
}