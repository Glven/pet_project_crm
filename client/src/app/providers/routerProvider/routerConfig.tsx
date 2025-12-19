import {createBrowserRouter} from "react-router-dom";
import {
    AUTH_PAGE,
    CLIENTS_PAGE,
    FUNNEL_PAGE,
    MAIN_PAGE, PASSWORD_FORGOT_PAGE, PASSWORD_RESET_PAGE,
    REGISTRATION_PAGE,
    SERVICES_PAGE, VERIFICATION_PAGE
} from "@/shared/lib/config/paths.ts";
import {ErrorFallback} from "@/widgets/error/ErrorFallback";
import {MainLayout} from "@/app/layouts";
import {MainPage} from "@/pages/MainPage";
import {Suspense} from "react";
import {NotFoundAsync} from "@/pages/NotFound";
import {Loading} from "@/shared/ui/Loading";
import {ClientsPageAsync} from "@/pages/Client/ClientsPage";
import {ServicesPageAsync} from "@/pages/Service/ServicesPage";
import {LeadsPageAsync} from "@/pages/Lead/LeadsPage";
import {SignInPage} from "@/pages/Auth/SignInPage";
import {ProtectedRoute} from "./ProtectedRoute.tsx";
import {SignUpPageAsync} from "@/pages/Auth/SignUpPage";
import {AuthGuard} from "@/app/layouts/AuthGuard";
import {SignUpVerifyPageAsync} from "@/pages/Auth/SignUpVerifyPage";
import {PasswordForgotPageAsync} from "@/pages/Auth/PasswordForgotPage";
import {PasswordResetPageAsync} from "@/pages/Auth/PasswordResetPage";

export function routerConfig() {
    return createBrowserRouter([
        {
            path: AUTH_PAGE,
            element: (
                <ProtectedRoute requiredAuth={false}>
                    <SignInPage/>
                </ProtectedRoute>
            ),

        },
        {
            path: REGISTRATION_PAGE,
            element: (
                <ProtectedRoute requiredAuth={false}>
                    <Suspense fallback={<Loading/>} children={<SignUpPageAsync/>}/>
                </ProtectedRoute>
            )
        },
        {
            path: VERIFICATION_PAGE,
            element: (
                <ProtectedRoute requiredAuth={false}>
                    <Suspense fallback={<Loading/>} children={<SignUpVerifyPageAsync/>}/>
                </ProtectedRoute>
            )
        },
        {
            path: PASSWORD_FORGOT_PAGE,
            element: (
                <ProtectedRoute requiredAuth={false}>
                    <Suspense fallback={<Loading/>} children={<PasswordForgotPageAsync/>}/>
                </ProtectedRoute>
            )
        },
        {
            path: PASSWORD_RESET_PAGE,
            element: (
                <ProtectedRoute requiredAuth={false}>
                    <Suspense fallback={<Loading/>} children={<PasswordResetPageAsync/>}/>
                </ProtectedRoute>
            )
        },
        {
            path: MAIN_PAGE,
            errorElement: <ErrorFallback/>,
            element: <AuthGuard/>,
            children: [
                {
                    element: <MainLayout/>,
                    children: [
                        {
                            index: true,
                            element: <MainPage/>
                        },
                        {
                            path: SERVICES_PAGE,
                            element: <Suspense fallback={<Loading/>} children={<ServicesPageAsync/>}/>
                        },
                        {
                            path: CLIENTS_PAGE,
                            element: <Suspense fallback={<Loading/>} children={<ClientsPageAsync/>}/>
                        },
                        {
                            path: FUNNEL_PAGE,
                            element: <Suspense fallback={<Loading/>} children={<LeadsPageAsync/>}/>
                        }
                    ]
                }
            ]
        },
        {
            path: "*",
            element: <Suspense fallback={<Loading/>} children={<NotFoundAsync/>}/>
        }
    ], {
        basename: MAIN_PAGE,
    })
}