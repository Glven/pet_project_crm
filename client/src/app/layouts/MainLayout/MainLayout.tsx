import type {FC} from "react";
import {Layout} from "antd";
import {Outlet} from "react-router-dom";
import {Sidebar} from "@/widgets/Layout/Sidebar";
import cls from "./MainLayout.module.sass";

export const MainLayout:FC = () => {
    const {Content} = Layout;

    return (
        <Layout>
            <Sidebar/>
            <Layout>
                <Content className={cls.content}>
                    <Outlet/>
                </Content>
            </Layout>
        </Layout>
    )
}