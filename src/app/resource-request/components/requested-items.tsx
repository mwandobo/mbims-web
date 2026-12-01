"use client"

import ProtectedRoute from '@/components/authentication/protected-route'
import PageHeader from '@/components/header/page-header'
import React, {JSX} from 'react'
import {usePageDataHook} from "@/hooks/page-render-hooks/use-page-data.hook";
import RequestedItemView from "@/app/resource-request/components/requested-item-view";

const formInputs = [
    {
        name: 'categoryId',
        type: 'select',
        label: 'Categories',
        value: '',
        optionsUrlData: "fetch-data/asset-categories",
        optionDataKey: 'name',
        required: true,
        isError: false,
        errorMessage: '',
        control_for: 'assets',
        control_type: 'update-url',
        layout: 'column'
    },
    {
        name: 'assetId',
        type: 'select',
        label: 'Assets',
        value: '',
        optionsUrlData:"fetch-data/assets-by-asset-categories",
        optionDataKey: 'name',
        required: true,
        isError: false,
        errorMessage: '',
        control: 'assets',
        layout: 'column'
    },
    {
        name: 'amount',
        type: 'text',
        label: 'Amount',
        required: true,
        isError: false,
        errorMessage: '',
        layout: 'column',
    },
]

const columns = [
    {
        id: 'assetName',
        numeric: false,
        disablePadding: false,
        label: 'Asset Name',
    },
    {
        id: 'categoryName',
        numeric: false,
        disablePadding: false,
        label: 'Category Name',
    },
    {
        id: 'amount',
        numeric: false,
        disablePadding: false,
        label: 'Amount',
    },

]

interface Props {
    requestId?: string,
    isShowButtons: boolean,
    permission: string,
}

function RequestedItems({requestId, permission, isShowButtons}: Props) {
    const url = `resource-request/requested-item?requestId=${requestId}`

    const {
        loading,
        createdForm,
        handleClick,
        tabular

    } = usePageDataHook({
        columns,
        formInputs,
        url,
        modalTitle: 'Requested Assets',
        viewUrl: '',
        state_properties: [],
        permission: permission,
        isApiV2: true,
        sliderComponent:RequestedItemView,
        inputSize: 'sm',
        isHideDelete: !isShowButtons,
        isHideEdit: !isShowButtons,
    })

    return (
        <ProtectedRoute
            permission={`${permission}_read`}
            isLoading={loading}
        >
            <PageHeader
                handleClick={handleClick}
                permission={`${permission}_create`}
                subHeader={"Requested Assets"}
                isHideAdd={!isShowButtons}
            />
            {tabular()}
            {createdForm( 'xs')}

        </ProtectedRoute>
    )
}

export default RequestedItems