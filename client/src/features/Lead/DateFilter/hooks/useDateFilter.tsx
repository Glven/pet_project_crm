import type {SelectProps} from "antd/lib";
import type {DateFilterType} from "@/features/Lead/DateFilter";
import {useEffect, useMemo, useState} from "react";
import {DatePicker} from "antd";
import type {Dayjs} from "dayjs";
import {useGetRange} from "@/features/Date";

const options: SelectProps['options'] = [];

const pushOption = (value: string, label: string) => {
    options.push({value, label});
}

pushOption('all', 'За всё время');
pushOption('week', 'За неделю');
pushOption('start_end', 'За период');
pushOption('start_after', 'С определенной даты');
pushOption('start_before', 'До определенной даты')

type OptionsType = 'all' | 'week' | 'start_end' | 'start_after' | 'start_before';

export const useDateFilter = (filterDate: DateFilterType) => {

    const [datePickerValue, setDatePickerValue] = useState<Dayjs | null>(null);
    const {getWeek} = useGetRange();

    const {
        filterEndDate,
        filterStartDate,
        handleChangeEndDate,
        handleChangeStartDate
    } = filterDate;
    const [value, setValue] = useState<OptionsType>('all');

    const handleChangeValue = (value: OptionsType) => {
        setValue(value);
        handleChangeStartDate(null);
        handleChangeEndDate(null);
        setDatePickerValue(null);
    }

    const handleRangeChange = (values: Dayjs[]) => {
        const [start_date, end_date] = values;
        handleChangeStartDate(start_date);
        handleChangeEndDate(end_date)
    }

    const handleDateChange = (date: Dayjs, value: 'start_after' | 'start_before') => {
        if (value === 'start_after') {
            handleChangeStartDate(date);
        }
        if (value === 'start_before') {
            handleChangeEndDate(date);
        }
        setDatePickerValue(date);
    }

    useEffect(() => {
        if (value !== 'week') return;

        handleChangeStartDate(getWeek().start);
        handleChangeEndDate(getWeek().end);
    }, [value]);


    const DateUI = useMemo(() => {

        switch (value) {
            case 'all':
                return null;
            case 'week':
                return null;
            case 'start_end':
                return <DatePicker.RangePicker
                    placeholder={['С', 'По']}
                    allowClear={false}
                    onChange={handleRangeChange}
                />
            case 'start_after':
                return <DatePicker
                    placeholder={'Период с'}
                    allowClear={false}
                    value={datePickerValue}
                    onChange={date => handleDateChange(date, 'start_after')}
                />
            case 'start_before':
                return <DatePicker
                    placeholder={'Период до'}
                    allowClear={false}
                    value={datePickerValue}
                    onChange={date => handleDateChange(date, 'start_before')}
                />
            default:
                return null;
        }

    }, [value, datePickerValue])

    return {
        options,
        value,
        handleChangeValue,
        DateUI
    }
}