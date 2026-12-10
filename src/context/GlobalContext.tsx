"use client"

import {createContext, useReducer, ReactNode, useEffect} from 'react';
import {getValueFromLocalStorage, setValueLocalStorage} from "@/utils/local-storage.util";

interface CurrentUserProps {
    first_name: string,
    last_name: string,
    email: string,
}

interface evaluationForm {
    data: any[]
}

interface viewedItem {
    id: string,
    from: string
}


interface planningItem {
    id?: string,
    from: string
}

interface notificationBody {
    count: string,
    notifications: any
}

interface slideOverContent {
    isOpen: boolean,
    sliderOverTitle: string
    sliderOverComponent: any
    from_id: string
    payload: any
}

interface filterBody {
    from: string,
    items: { name: string, value:string }[]
}

export type Layout = "classic" | "modern";

const DEFAULT_LAYOUT: Layout =
    process.env.NEXT_PUBLIC_LAYOUT === "new" ? "modern" : "classic";

type State = {
    currentUser: CurrentUserProps | null;
    evaluationForm
    selectedSubSidebarItem: string
    inEvaluation: boolean
    refreshNotification: boolean
    isPageStateChange: boolean
    isSideBarHidden: boolean
    viewItemRefreshAfterApproval: boolean
    viewedItem
    notificationBody
    planningItem
    slideOverContent
    filterBody
    filter: string
    layout: Layout
};

type Action = {
    type: string;
    payload?: any;
};

type Dispatch = (action: Action) => void;

const initialViewedItem: viewedItem = {
    id: '',
    from: ''
}

const initialPlanningItem: planningItem = {
    id: '',
    from: ''
}

const initialNotificationBody: notificationBody = {
    count: '0',
    notifications: []
}

const initialSlideOverContent: slideOverContent = {
    isOpen: false,
    sliderOverTitle: '',
    from_id: '',
    payload: null,
    sliderOverComponent: () => ''
}

const initialEvaluationForm: evaluationForm = {
    data: [],
}

const initialFilteringBody: filterBody = {
    from: '',
    items: []
}

const initialState: State = {
    currentUser: null,
    evaluationForm: initialEvaluationForm,
    selectedSubSidebarItem: '',
    viewItemRefreshAfterApproval: false,
    viewedItem: initialViewedItem,
    notificationBody: initialNotificationBody,
    inEvaluation: false,
    refreshNotification: false,
    isSideBarHidden: false,
    isPageStateChange: false,
    slideOverContent: initialSlideOverContent,
    filterBody: initialFilteringBody,
    planningItem: initialPlanningItem,
    filter: '',
    layout: DEFAULT_LAYOUT,
};

export const GlobalContext = createContext<{ state: State; dispatch: Dispatch }>({
    state: initialState,
    dispatch: () => {
    }
});

export const updateContextReducer = (state: State, action: Action): State => {
    switch (action.type) {
        case 'SET_CURRENT_USER':
            return {
                ...state,
                currentUser: action.payload
            };

        case 'UPDATE_PAGE_STATE':
            return {
                ...state,
                isPageStateChange: !state.isPageStateChange
            };

        case 'UPDATE_EVALUATION_FORM':
            // Assume action.payload contains the object with an 'id' to be updated and new values

            return {
                ...state,
                evaluationForm: {
                    ...state.evaluationForm,
                    data: action.payload,
                },
            };
        case 'SET_SUB_SIDEBAR_ITEM':
            setValueLocalStorage('selected_sub_sidebar_item', action.payload);
            return {
                ...state,
                selectedSubSidebarItem: action.payload
            };
        case 'SET_SUB_VIEW_ITEM':
            setValueLocalStorage('sub_view_item', JSON.stringify(action.payload));
            return {
                ...state,
                viewedItem: action.payload
            };
        case 'SET_PLANNING_ITEM':
            setValueLocalStorage('planningItem',JSON.stringify( action.payload))
            return {
                ...state,
                planningItem: action.payload
            };
        case 'SET_FILTER_BODY':
            setValueLocalStorage('filters',JSON.stringify( action.payload))
            return {
                ...state,
                filterBody: action.payload
            };
        case 'UPDATE_APPLY_FILTERS':
            setValueLocalStorage('filter',action.payload)
            return {
                ...state,
                filter: action.payload
            };
        case 'UPDATE_VIEW_ITEM_REFRESH_AFTER_APPROVAL':
            return {
                ...state,
                viewItemRefreshAfterApproval: !state.viewItemRefreshAfterApproval
            };
        case 'UPDATE_IN_EVALUATION':
            setValueLocalStorage('inEvaluation', action.payload)

            return {
                ...state,
                inEvaluation: action.payload
            };

        case 'UPDATE_NOTIFICATIONS':
            setValueLocalStorage('refreshNotification', action.payload)

            return {
                ...state,
                refreshNotification: action.payload
            };
        case 'UPDATE_HIDE_SIDEBAR':
            setValueLocalStorage('isSideBarHidden', !state.isSideBarHidden)
            return {
                ...state,
                isSideBarHidden: !state.isSideBarHidden
            };
        case 'UPDATE_NOTIFICATION_BODY':
            setValueLocalStorage('notificationBody', JSON.stringify(action.payload))
            return {
                ...state,
                notificationBody: action.payload
            };
        case 'UPDATE_SLIDE_OVER_CONTENT':
            return {
                ...state,
                slideOverContent: action.payload
            };
        case 'SET_LAYOUT':
            setValueLocalStorage('layout', action.payload)
            return {
                ...state,
                layout: action.payload
            };
        default:
            return state;
    }
};

type Props = {
    children: ReactNode;
};

export const GlobalContextProvider = ({children}: Props) => {
    const [state, dispatch] = useReducer(updateContextReducer, initialState);
    useEffect(() => {
        try {
            const saved = getValueFromLocalStorage('layout');
            if (saved === 'classic' || saved === 'modern') {
                dispatch({type: 'SET_LAYOUT', payload: saved});
            }
        } catch {}
    }, []);
    return (
        <GlobalContext.Provider value={{state, dispatch}}>
            {children}
        </GlobalContext.Provider>
    );
};