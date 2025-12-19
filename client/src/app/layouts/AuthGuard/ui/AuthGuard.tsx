import type {FC} from "react";
import {AdminApi, useAdminStore} from "@/entities/Admin";
import {useEffect, useState} from "react";
import {Loading} from "@/shared/ui/Loading";
import {Navigate} from "react-router";
import {AUTH_PAGE} from "@/shared/lib/config/paths.ts";
import {Outlet} from "react-router-dom";

export const AuthGuard:FC = () => {
    const {isAuth, setIsAuth} = useAdminStore(state => state);
    const [isChecking, setIsChecking] = useState(true);

    const checkAuth = async() => {
        if (!localStorage.getItem('token')) {
            setIsChecking(false);
            return;
        }

        try {
            setIsChecking(true);
            const data = await AdminApi.check();

            if (data && data.token) {
                setIsAuth(true);
                localStorage.setItem('token', data.token);
            } else {
                setIsAuth(false);
                localStorage.removeItem('token');
            }
        } catch (e) {
            console.error(e)
        } finally {
            setIsChecking(false);
        }
    }

    useEffect(() => {
        checkAuth()
    }, []);

    if (isChecking) return <Loading/>

    if (!isAuth) {
        return <Navigate to={AUTH_PAGE} state={{from: location.pathname}} replace/>
    }

    return <Outlet/>
}