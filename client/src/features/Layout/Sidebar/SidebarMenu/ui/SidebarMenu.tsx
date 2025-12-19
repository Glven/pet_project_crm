import type {FC, ReactNode} from "react";
import {Menu} from "antd";
import type {MenuProps} from "antd";
import {FunnelPlotOutlined, ReadOutlined, UsergroupAddOutlined, WindowsOutlined} from "@ant-design/icons";
import "./SidebarMenu.sass";
import {useSidebarMenuStore} from "@/features/Layout/Sidebar/SidebarMenu";
import {clsx} from "clsx";
import {useSidebarStore} from "@/entities/Layout/Sidebar";
import {useNavigate} from "react-router";
import {CLIENTS_PAGE, FUNNEL_PAGE, MAIN_PAGE, SERVICES_PAGE} from "@/shared/lib/config/paths.ts";


type IMenuKeys = 'main' | 'services' | 'funnel' | 'clients'

export const SidebarMenu:FC = () => {
    const {activeKey, setActiveKey} = useSidebarMenuStore(state => state);
    const isSidebarOpen = useSidebarStore(state => state.isSidebarOpen);
    const navigate = useNavigate();

    const getItem = (key: string, label: string, icon: ReactNode) => {
        return {
            key,
            label,
            icon
        }
    }

    const items: MenuProps['items'] = [
        getItem('main', 'Рабочий стол', <WindowsOutlined className={'sidebar-menu__icon'}/>),
        getItem('services', 'Услуги', <ReadOutlined className={'sidebar-menu__icon'}/>),
        getItem('funnel', 'Воронка', <FunnelPlotOutlined  className={'sidebar-menu__icon'}/>),
        getItem('clients', 'Клиенты', <UsergroupAddOutlined className={'sidebar-menu__icon'}/>)
    ]

    const navigateBySwitch = (key: IMenuKeys) => {
        switch (key) {
            case 'main':
                navigate(MAIN_PAGE);
                break;
            case 'services':
                navigate(SERVICES_PAGE);
                break;
            case 'funnel':
                navigate(FUNNEL_PAGE);
                break;
            case 'clients':
                navigate(CLIENTS_PAGE);
                break;
            default:
                navigate(MAIN_PAGE);
                break;
        }
    }

    const handleClick = (key: IMenuKeys) => {
        setActiveKey(key);
        navigateBySwitch(key);
    }

    return (
        <div
            className={clsx(
                'sidebar-menu',
                !isSidebarOpen && 'sidebar-menu--inactive'
            )}
        >
            <Menu
                selectedKeys={[activeKey]}
                items={items}
                selectable={false}
                onClick={e => handleClick(e.key)}
            />
        </div>
    )
}