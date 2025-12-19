import {useSetMenuKey} from "@/features/Layout/Sidebar/SidebarMenu";
import type {LeadType, confirmation_status, attendance_status} from "@/entities/Lead";
import {useEditStore} from "@/features/EditFlag";
import {useEffect, useMemo, useState} from "react";
import {LeadApi, useLeadStore} from "@/entities/Lead";
import {LeadInfo} from "@/entities/Lead/LeadInfo";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";
import {AddLeadForm} from "@/features/Lead/AddLead";
import type {Dayjs} from "dayjs";
import type {DateFilterType} from "@/features/Lead/DateFilter";

interface LeadResponse {
    [key: confirmation_status | attendance_status]: LeadType[]
}

export const useLeadsPage = () => {
    useSetMenuKey('funnel');
    const {isEdit, setIsEdit} = useEditStore(state => state);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [leadResponse, setLeadResponse] = useState<LeadResponse|null>(null);
    const [filterStartDate, setFilterStartDate] = useState<Date | null>(null);
    const [filterEndDate, setFilterEndDate] = useState<Date | null>(null);
    const isOpen = useLeadDrawerStore(state => state.isOpen);
    const {
        lead,
        isLeadAdd
    } = useLeadStore(state => state);

    const fetchData = async(start_date?: Date|null, end_date?: Date|null) => {
        try {
            const {data} = await LeadApi.getAllLeads(start_date, end_date);

            setIsEdit(false);
            setLeadResponse(data);
        } catch (e) {
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    }

    const handleChangeStartDate = (value: Dayjs|null) => {
        if (!value) {
            setFilterStartDate(null);
            return;
        }
        setFilterStartDate(new Date(value.year(), value.month(), value.date(), 0, 0, 0, 0));
    }

    const handleChangeEndDate = (value: Dayjs|null) => {
        if (!value) {
            setFilterEndDate(null);
            return;
        }
        setFilterEndDate(new Date(value.year(), value.month(), value.date(), 23, 59, 59, 9999));
    }

    useEffect(() => {
        setIsLoading(true);

        fetchData(filterStartDate, filterEndDate);
    }, [filterStartDate, filterEndDate]);


    useEffect(() => {
        if (!isEdit) return;

        setIsLoading(true);
        fetchData(filterStartDate, filterEndDate);
    }, [isEdit]);


    const drawerUI = useMemo(() => {
        if (lead && !isLeadAdd) {
            return <LeadInfo lead={lead}/>
        } else if (!lead && isLeadAdd) {
            return <AddLeadForm/>
        }
        return null;
    }, [lead, isLeadAdd])


    return {
        isLoading,
        leadResponse,
        drawerUI,
        isOpen,
        filterDate: {
            filterStartDate,
            filterEndDate,
            handleChangeEndDate,
            handleChangeStartDate
        } as DateFilterType
    }
}