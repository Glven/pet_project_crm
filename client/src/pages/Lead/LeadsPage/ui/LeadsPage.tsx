import type {FC} from "react";
import cls from "./LeadsPage.module.sass";
import {Flex} from "antd";
import {LeadColumn} from "@/widgets/Lead/LeadColumn";
import {allLeadStatuses} from "@/entities/Lead";
import {useLeadsPage} from "@/pages/Lead/LeadsPage";
import {LeadDrawer} from "@/features/Lead/LeadDrawer";
import {AddLeadButton} from "@/features/Lead/AddLead";
import {DateFilter} from "@/features/Lead/DateFilter";

const LeadsPage:FC = () => {

    const {
        isLoading,
        leadResponse,
        drawerUI,
        isOpen,
        filterDate
    } = useLeadsPage();

    if (!leadResponse) return <></>;

    return (
        <Flex className={cls.leads}>
            <LeadDrawer>
                {drawerUI}
            </LeadDrawer>
            {!isOpen && <AddLeadButton/>}
            <DateFilter filterDate={filterDate}/>
            <Flex className={cls.leads__wrapper}>
                {allLeadStatuses.map(leadStatus =>
                    <LeadColumn
                        key={leadStatus.status}
                        isLoading={isLoading}
                        leads={leadResponse[leadStatus.status]}
                        leadStatus={leadStatus}
                    />
                )}
            </Flex>
        </Flex>
    )
}

export default LeadsPage