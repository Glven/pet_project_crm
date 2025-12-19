import type {FC, ReactNode} from "react";
import {useAdminStore} from "@/entities/Admin";
import {Navigate, useLocation} from "react-router";
import {AUTH_PAGE, MAIN_PAGE} from "@/shared/lib/config/paths.ts";

interface Props {
    children: ReactNode
    requiredAuth?: boolean
}

export const ProtectedRoute:FC<Props> = ({children, requiredAuth = true}) => {

    const isAuth = useAdminStore(state => state.isAuth);
    const location = useLocation();

    if (requiredAuth && !isAuth) {
        return <Navigate to={AUTH_PAGE} state={{from: location}} replace/>
    }

    if (!requiredAuth && isAuth) {
        return <Navigate to={MAIN_PAGE} replace/>
    }

    return <>{children}</>
}