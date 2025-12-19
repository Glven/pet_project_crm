import type { FC } from "react";
import { useEffect, useState, useMemo } from "react";
import type { Dayjs } from "dayjs";
import { useGetRange } from "@/features/Date";
import { Loading } from "@/shared/ui/Loading";
import { LeadApi } from "@/entities/Lead";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip
} from 'chart.js';
import { Bar } from "react-chartjs-2";
import dayjs from "dayjs";
import { DatePicker, Flex, Radio } from "antd";
import type { RadioGroupProps } from "antd/lib";
import {useSidebarStore} from "@/entities/Layout/Sidebar";

interface DailyData {
    date: string
    daily_amount: number
    lead_count: number
    average_amount: number
}

type PeriodType = 'week' | 'currentMonth' | 'lastMonth';

// @ts-ignore
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

export const MonetaryChart: FC = () => {
    const [startDate, setStartDate] = useState<Dayjs | null>(null);
    const [endDate, setEndDate] = useState<Dayjs | null>(null);
    const [data, setData] = useState<DailyData[]>([]);
    const [average, setAverage] = useState<number>(0);
    const [total, setTotal] = useState<number>(0);
    const { getWeek, getCurrentMonth, getLastMonth } = useGetRange();
    const [loading, setLoading] = useState<boolean>(false);
    const [optionsValue, setOptionsValue] = useState<PeriodType>('week');
    const isOpen = useSidebarStore(state => state.isSidebarOpen);


    useEffect(() => {
        const { start, end } = getWeek();
        setStartDate(start.startOf('day'));
        setEndDate(end.endOf('day'));
    }, []);

    const fetchMonetary = async (start_date: Dayjs, end_date: Dayjs) => {
        setLoading(true);
        try {
            const data = await LeadApi.getMonetary(start_date.toDate(), end_date.toDate());
            setData(data.daily || []);
            setTotal(data.total || 0);
            setAverage(data.average || 0);

        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!startDate || !endDate) return;
        fetchMonetary(startDate, endDate);
    }, [startDate, endDate]);

    const chartData = useMemo(() => {
        if (!startDate || !endDate) {
            return {
                labels: [],
                values: [],
                daysWithData: [] as string[],
                dates: [] as Dayjs[]
            };
        }

        const dateMap = new Map<string, DailyData>();
        data.forEach(item => {
            const normalizedDate = dayjs(item.date).format('YYYY-MM-DD');
            dateMap.set(normalizedDate, item);
        });

        const labels: string[] = [];
        const values: number[] = [];
        const daysWithData: string[] = [];
        const dates: Dayjs[] = [];

        let currentDate = startDate.clone();

        while (currentDate.isBefore(endDate) || currentDate.isSame(endDate, 'day')) {
            const dateKey = currentDate.format('YYYY-MM-DD');

            const dayNum = currentDate.date();
            const monthNum = currentDate.month() + 1;

            if (dayNum === 1 || labels.length === 0) {
                labels.push(`${dayNum}.${monthNum}`);
            } else {
                labels.push(dayNum.toString());
            }

            const dayData = dateMap.get(dateKey);
            const dailyAmount = dayData?.daily_amount || 0;

            values.push(dailyAmount);
            dates.push(currentDate.clone());

            if (dailyAmount > 0) {
                daysWithData.push(dateKey);
            }

            currentDate = currentDate.add(1, 'day');
        }

        return {
            labels,
            values,
            daysWithData,
            dates
        };
    }, [data, startDate, endDate]);

    const periodDays = useMemo(() => {
        if (!startDate || !endDate) return 0;
        return endDate.diff(startDate, 'day') + 1;
    }, [startDate, endDate]);

    const buttonOptions: RadioGroupProps['options'] = [
        { value: 'week', label: 'Неделя' },
        { value: 'currentMonth', label: 'Месяц' },
        { value: 'lastMonth', label: 'Предыдущий месяц' }
    ];

    const handleSelectPeriod = (period: PeriodType) => {
        let start: Dayjs;
        let end: Dayjs;

        switch (period) {
            case 'week':
                ({ start, end } = getWeek());
                break;
            case 'currentMonth':
                ({ start, end } = getCurrentMonth());
                break;
            case 'lastMonth':
                ({ start, end } = getLastMonth());
                break;
            default:
                ({ start, end } = getWeek());
        }

        setStartDate(start.startOf('day'));
        setEndDate(end.endOf('day'));
    };

    useEffect(() => {
        if (!optionsValue) return;
        handleSelectPeriod(optionsValue);
    }, [optionsValue]);

    const handleRangeChange = (values: Dayjs[] | null) => {
        if (!values) {
            setOptionsValue('week');
            handleSelectPeriod('week');
            return;
        }

        setOptionsValue(null);
        const [start, end] = values;
        setStartDate(start.startOf('day'));
        setEndDate(end.endOf('day'));
    };

    const chartConfig = useMemo(() => {
        if (!chartData.labels.length) return null;

        return {
            labels: chartData.labels,
            datasets: [{
                data: chartData.values,
                backgroundColor: '#4CAF50',
                borderColor: '#388E3C',
                borderWidth: 1,
                borderRadius: 4
            }]
        };
    }, [chartData]);

    const chartOptions = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                callbacks: {
                    label: (context: any) => {
                        const value = context.parsed.y;
                        const dateIndex = context.dataIndex;

                        if (chartData.dates[dateIndex]) {
                            const date = chartData.dates[dateIndex];
                            const dateKey = date.format('YYYY-MM-DD');
                            const dayData = data.find(item =>
                                dayjs(item.date).format('YYYY-MM-DD') === dateKey
                            );

                            if (dayData) {
                                return [
                                    `${date.format('DD.MM.YYYY')}: ${value.toLocaleString('ru-RU')} ₽`,
                                    `Средний чек: ${Math.round(dayData.average_amount).toLocaleString('ru-RU')} ₽`,
                                    `Количество: ${dayData.lead_count || 0}`
                                ];
                            }

                            return `${date.format('DD.MM.YYYY')}: 0 ₽`;
                        }

                        return `${value.toLocaleString('ru-RU')} ₽`;
                    }
                }
            }
        },
        scales: {
            x: {
                grid: { display: false }
            },
            y: {
                beginAtZero: true,
                ticks: {
                    callback: (val: any) => {
                        if (typeof val === 'number') {
                            return `${val.toLocaleString('ru-RU')} ₽`;
                        }
                        return val;
                    }
                }
            }
        }
    }), [chartData, data]);

    if (loading) return <Loading />;

    return (
        <div style={{ padding: '20px', maxWidth: isOpen ? 700 : 900 }}>
            <Flex gap={20} wrap>
                <Radio.Group
                    options={buttonOptions}
                    value={optionsValue}
                    onChange={e => setOptionsValue(e.target.value)}
                    optionType="button"
                    buttonStyle="solid"
                />
                <DatePicker.RangePicker
                    onChange={handleRangeChange}
                    placeholder={['Период с', 'Период до']}
                    value={startDate && endDate ? [startDate, endDate] : null}
                />
            </Flex>

            {startDate && endDate && (
                <div style={{
                    marginBottom: '20px',
                    padding: '10px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '6px'
                }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        Период: {startDate.format('DD.MM.YYYY')} - {endDate.format('DD.MM.YYYY')}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                        {periodDays} дней, {data.filter(d => d.daily_amount > 0).length} с доходами
                    </div>
                </div>
            )}

            {data.length > 0 && (
                <div style={{
                    display: 'flex',
                    gap: '15px',
                    marginBottom: '20px',
                    flexWrap: 'wrap'
                }}>
                    <div style={{
                        backgroundColor: '#f5f5f5',
                        padding: '15px',
                        borderRadius: '6px',
                        minWidth: '150px'
                    }}>
                        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#4CAF50' }}>
                            {total.toLocaleString('ru-RU')} ₽
                        </div>
                        <div style={{ fontSize: '14px', color: '#666' }}>Общий доход</div>
                    </div>

                    <div style={{
                        backgroundColor: '#f5f5f5',
                        padding: '15px',
                        borderRadius: '6px',
                        minWidth: '150px'
                    }}>
                        <div style={{ fontSize: '18px', fontWeight: 'bold' }}>
                            {Math.round(average).toLocaleString('ru-RU')} ₽
                        </div>
                        <div style={{ fontSize: '14px', color: '#666' }}>Средний за день</div>
                    </div>
                </div>
            )}

            <div style={{ height: '300px', marginBottom: '20px' }}>
                {chartConfig && chartData.labels.length > 0 ? (
                    <Bar data={chartConfig} options={chartOptions} />
                ) : (
                    <div style={{
                        height: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#999'
                    }}>
                        Нет данных за выбранный период
                    </div>
                )}
            </div>

            {chartData.daysWithData.length > 0 && (
                <div style={{
                    backgroundColor: '#f9f9f9',
                    padding: '15px',
                    borderRadius: '6px',
                    marginTop: '20px'
                }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '10px' }}>
                        Дни с доходами ({chartData.daysWithData.length}):
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {chartData.daysWithData.map((dateKey, index) => {
                            const dayData = data.find(item =>
                                dayjs(item.date).format('YYYY-MM-DD') === dateKey
                            );

                            if (!dayData) return null;

                            const date = dayjs(dateKey);

                            return (
                                <div
                                    key={index}
                                    style={{
                                        backgroundColor: '#fff',
                                        padding: '8px 12px',
                                        borderRadius: '4px',
                                        border: '1px solid #e0e0e0',
                                        fontSize: '14px'
                                    }}
                                >
                                    <div style={{ fontWeight: 'bold' }}>
                                        {date.format('DD.MM')}
                                    </div>
                                    <div style={{ color: '#4CAF50', fontWeight: 'bold' }}>
                                        {dayData.daily_amount.toLocaleString('ru-RU')} ₽
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#666' }}>
                                        Записей: {dayData.lead_count || 0}
                                    </div>
                                </div>
                            );
                        }).filter(Boolean)}
                    </div>
                </div>
            )}
        </div>
    );
};