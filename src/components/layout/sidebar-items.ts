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
    ArrowLeftRight,
    Terminal,
    BanknoteArrowUp,
    FileUser,
    Group,
} from "lucide-react";

export interface ISubItem {
    name: string
    path: string
    icon: LucideIcon
    group?: string
    permission?: string
}

export interface ISidebarItem {
    name: string
    path: string
    icon: LucideIcon
    items?: ISubItem[]
    group?: string
    permission?: string
}

// export const items: ISidebarItem[] = [
//     // paste your full items array here, unchanged
// ]

export  const items: ISidebarItem[] = [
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