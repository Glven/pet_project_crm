import {Form} from "antd";
import type {LeadType} from "@/entities/Lead";
import {LeadApi, useLeadStore} from "@/entities/Lead";
import {useLeadDrawerStore} from "@/features/Lead/LeadDrawer";
import type {Dayjs} from "dayjs";
import dayjs from "dayjs";
import {useEffect, useMemo, useState} from "react";
import type {ServiceType} from "@/entities/Service";
import {ServiceApi} from "@/entities/Service";
import {useEditStore} from "@/features/EditFlag";

interface FormValues {
    clientId: string
    serviceIds: string[]
    date: Dayjs
    time: Dayjs
    comment: string|undefined
}

export const useAddLeadForm = () => {
    const [form] = Form.useForm();
    const setIsLeadAdd = useLeadStore(state => state.setIsLeadAdd)
    const closeDrawer = useLeadDrawerStore(state => state.handleClose);
    const [leads, setLeads] = useState<LeadType[]>([]);
    const [selectedServices, setSelectedServices] = useState<ServiceType[]>([]);
    const [selectedDate, setSelectedDate] = useState<Dayjs|null>(null);
    const [selectedTime, setSelectedTime] = useState<Dayjs|null>(null);
    const [serviceIds, setServiceIds] = useState<string[]>([]);
    const setIsEdit = useEditStore(state => state.setIsEdit)

    const handleChangeService = (serviceIds: string[]) => setServiceIds(serviceIds)

    const fetchServices = async(servicesIds: string[]) => {
        try {
            const data = await ServiceApi.getServicesById(servicesIds);

            setSelectedServices(data);
        } catch (e) {
            console.error(e);
        }
    }

    useEffect(() => {
        fetchServices(serviceIds);
    }, [serviceIds]);

    const selectedDuration = useMemo(() => {
        return selectedServices.reduce((acc, service) => acc + (service.duration || 0), 0);
    }, [selectedServices]);

    const getTotalDurationMs = (services: ServiceType[]) => {
        return services.reduce((acc, service) => acc + service.duration, 0) * 60 * 1000;
    };

    const busySlots = useMemo(() => {
        return leads.map(({ scheduled_at, services, id }) => {
            if (!scheduled_at) return null;

            const startDate = new Date(scheduled_at);
            const durationMs = getTotalDurationMs(services || []);
            const endDate = new Date(startDate.getTime() + durationMs);

            return {
                start: startDate.toISOString(),
                end: endDate.toISOString(),
            };
        })
    }, [leads]);


    const fetchLeadsByDate = async(date: string) => {
        try {
            const data = await LeadApi.getLeadByDate(date);

            setLeads(data);
        } catch (e) {
            console.error(e);
        }
    }

    const handleDateChange = (date: Dayjs) => {
        const dateString = date.format('YYYY-MM-DD');
        setSelectedDate(date);
        fetchLeadsByDate(dateString);
    }

    const handleTimeChange = (time: Dayjs) => {
        setSelectedTime(time);
    }


    const disabledDate = (current: Dayjs) => {
        return current && current < dayjs().startOf('day');
    };

    const isTimeSlotAvailable = (
        checkDate: Dayjs,
        checkTime: Dayjs,
        durationMinutes: number = selectedDuration
    ): boolean => {
        if (!checkDate || !checkTime || !durationMinutes) return true;

        const startDateTime = checkDate
            .hour(checkTime.hour())
            .minute(checkTime.minute())
            .second(0)
            .millisecond(0);

        const endDateTime = startDateTime.add(durationMinutes, 'minute');

        for (const slot of busySlots) {
            if (!slot) continue;

            const slotStart = dayjs(slot.start);
            const slotEnd = dayjs(slot.end);

            if (startDateTime.isBefore(slotEnd) && endDateTime.isAfter(slotStart)) {
                return false;
            }
        }

        return true;
    };

    const validateTimeSlot = () => {
        const date = form.getFieldValue('date');
        const time = form.getFieldValue('time');

        if (!date || !time) {
            return Promise.resolve();
        }

        if (!isTimeSlotAvailable(date, time, selectedDuration)) {
            return Promise.reject('Выбранное время уже занято');
        }

        return Promise.resolve();
    };


    const handleReset = () => {
        setIsLeadAdd(false);
        closeDrawer();
        form.resetFields();
    }


    const handleSubmit = async(values: FormValues) => {
        const {
            date,
            time,
            clientId,
            serviceIds,
            comment
        } = values;

        const dateTime = new Date(date.year(), date.month(), date.date(), time.hour(), time.minute(), 0, 0);

        try {
            const data = await LeadApi.createLead({
                scheduled_at: dateTime,
                clientId: clientId,
                comment: comment,
                serviceIds,
            })

            if (!data) {
                form.resetFields();
                return;
            }

            handleReset();
            setIsEdit(true);
        } catch (e) {
            console.error(e);
        }
    }


    return {
        disabledDate,
        form,
        handleReset,
        handleDateChange,
        handleTimeChange,
        validateTimeSlot,
        handleChangeService,
        selectedDate,
        serviceIds,
        handleSubmit
    }
}