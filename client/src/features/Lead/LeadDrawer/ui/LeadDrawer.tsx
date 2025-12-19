import {Drawer} from "antd";
import type {FC, ReactNode} from "react";
import {useLeadStore} from "@/entities/Lead";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";
import {useMemo} from "react";
import {DeleteLeadButton} from "@/features/Lead/DeleteLead";

interface Props {
    children?: ReactNode
}

export const LeadDrawer:FC<Props> = ({children}) => {

    const {setLead, setIsLeadAdd, lead, isLeadAdd} = useLeadStore(state => state);
    const {isOpen, handleClose: close} = useLeadDrawerStore(state => state);


    const handleClose = () => {
        close();
        setLead(null);
        setIsLeadAdd(false);
    }


    const title = useMemo(() => {
        if (isLeadAdd && !lead) return 'Добавление записи';
        if (!isLeadAdd && lead) return 'Просмотр записи';
    }, [isLeadAdd, lead])


    const extraUI = useMemo(() => {
        if (lead && !isLeadAdd) return <DeleteLeadButton id={lead.id}/>
        return null;
    }, [lead, isLeadAdd])

    return (
        <Drawer
            open={isOpen}
            width={800}
            onClose={handleClose}
            title={title}
            extra={extraUI}
        >
            {children}
        </Drawer>
    )
}

