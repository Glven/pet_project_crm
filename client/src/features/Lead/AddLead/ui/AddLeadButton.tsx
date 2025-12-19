import {useLeadStore} from "@/entities/Lead";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";
import type {FC} from "react";
import {FloatButton, Tooltip} from "antd";
import {PlusOutlined} from "@ant-design/icons";

export const AddLeadButton:FC = () => {
    const {setLead, setIsLeadAdd} = useLeadStore(state => state);
    const handleOpen = useLeadDrawerStore(state => state.handleOpen);

    const handleClick = () => {
        setLead(null);
        setIsLeadAdd(true);
        handleOpen();
    }

    return (
        <Tooltip
            placement={'left'}
            title={'Добавить запись'}
        >
            <FloatButton
                type={"primary"}
                onClick={handleClick}
                icon={<PlusOutlined/>}
            />
        </Tooltip>
    )
}