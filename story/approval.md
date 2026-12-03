 This is the story about how approval has been done in my system

 Available Data

 1. System Approvals
    These are approvals that are mapped to backend service
    User create approvals from system approvals
    Every User Approval must select its system Approval

2. User Approvals
    These are approvals created by user and they map to system approvals
    Inside this you can define multiple levels

3.Approval Levels
    In an individual approval, levels are created
    Each level will have a single role attached to it
    Role of course have multiple users

All above is to make sure we have as a fluidity approval as we can
Now How all above is used in Crud operation

Firstly,
    There is the hook called useApprovalsAndButtonsHook that handles all approval logics
    This is the single entry point for all approvals issues
    An individual component only have to call this and pass the required items and then that just it

    It accepts a number of inputs to perform approval management

            data,
            entityId: id,
            redirectUrl: `resource-request/${id}`,
            onAfterApprove: fetchData,


    Data
    This is the payload of a single item from the backend
    This is the payload that needs approval management

    entityId
    This is the Id of the payload to be approved

    redirectUrl
    This is the Url used to redirect after approval

    onAfterApprove
    This is the callback to be called after approval has been completed

