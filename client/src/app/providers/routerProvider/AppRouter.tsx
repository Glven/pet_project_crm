import {routerConfig} from "./routerConfig.tsx";
import {RouterProvider} from "react-router-dom";

export const AppRouter = () => {
    return <RouterProvider router={routerConfig()}/>
}