"use client"

import {
    LayoutDashboard,
    LucideIcon,
    RollerCoaster,
    Settings,
    Table,
    User,
    Users,
    FileBox,
    ShieldEllipsis,
    ArrowLeftRight, Terminal,
    ArrowLeftFromLine, BanknoteArrowUp, FileUser, Group
} from 'lucide-react'
import React from 'react'
import SidebarItem from './item'
import {useGlobalContextHook} from "@/hooks/useGlobalContextHook";
import {checkPermissions} from "@/utils/check-permissions";
import LogoComponent from "@/components/logo/logo.component";

interface ISidebarItem {
    name: string
    path: string
    icon: LucideIcon
    items?: ISubItem[]
    group?: string
    permission?: string
}

interface ISubItem {
    name: string
    path: string
    icon: LucideIcon
    group?: string
    permission?: string
}

const items: ISidebarItem[] = [
    {
        name: 'Dashboard',
        path: '/dashboard',
        icon: LayoutDashboard,
        permission: 'dashboard_read'
    },
    {
        name: 'Administration',
        path: '/administration',
        permission: 'administration_read',
        icon: ShieldEllipsis,
        items: [
            {
                name: 'Departments',
                path: '/administration/departments',
                permission: 'department_read',
                icon: Table
            },
            {
                name: 'Positions',
                path: '/administration/positions',
                permission: 'position_read',
                icon: Table
            },
            {
                name: 'Employees',
                path: '/administration/employees',
                permission: 'employee_read',
                icon: User
            },
            {
                name: 'Units',
                path: '/administration/units',
                permission: 'unit_read',
                icon: User
            },
            {
                name: 'Roles',
                path: '/administration/roles',
                permission: 'role_read',
                icon: RollerCoaster
            },
            {
                name: 'Approvals',
                path: '/administration/approvals',
                permission: 'approval_read',
                icon: Terminal
            },
        ]
    },
    {
        name: 'Asset Management',
        path: '/asset-management',
        permission: 'asset_management_read',
        icon: ShieldEllipsis,
        items: [
            {
                name: 'Asset Categories',
                path: '/asset-management/asset-category',
                permission: 'asset_category_read',
                icon: Group
            },
            {
                name: 'Assets',
                path: '/asset-management/asset',
                permission: 'asset_read',
                icon: FileBox
            },
        ]
    },

    {
        name: 'Resource Request',
        path: '/resource-request',
        permission: 'resource_request_read',
        icon: ShieldEllipsis,
        items: [
            {
                name: 'Finance Request',
                path: '/resource-request/finance-resource-request',
                permission: 'finance_resource_request_read',
                icon: FileUser
            },
        ]
    },

    {
        name: 'Performance Management',
        path: '/performance-management',
        permission: 'performance_read',
        icon: ShieldEllipsis,
    },

    {
        name: 'Customers',
        path: '/customer',
        permission: 'customer_read',
        icon: Users
    },
    {
        name: 'Deposits',
        path: '/deposit',
        icon: BanknoteArrowUp,
        permission: 'deposits_read',
    },
    {
        name: 'Transactions',
        path: '/transaction',
        permission: 'transaction_read',
        icon: Users
    },
    {
        name: 'Reconciliation',
        path: '/reconciliation',
        icon: ArrowLeftRight,
        permission: 'reconciliation_read',
    },
    {
        name: 'Settings',
        path: '/settings',
        icon: Settings,
        permission: 'setting_read',
    },
]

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
                {/* Logo row, same height as the header */}
                <div className="h-16 flex-shrink-0 flex items-center justify-between px-4">
                    <LogoComponent />
                    <button onClick={toggleSideBar} className="md:hidden">
                        <ArrowLeftFromLine size={28} className="text-gray-400" strokeWidth={2}/>
                    </button>
                </div>

                {/* Menu items */}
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