import type { FC } from "react";
import { useEffect, useState } from "react";
import { LeadApi, leadStatusesObj } from "@/entities/Lead";
import { Loading } from "@/shared/ui/Loading";
import { Doughnut } from "react-chartjs-2";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    type ChartOptions,
} from 'chart.js';
import cls from "./LeadPie.module.sass";
import {Flex} from "antd";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";
// @ts-ignore
ChartJS.register(ArcElement, Tooltip, Legend);

interface iStatistic {
    completed: number
    noShow: number
    pending: number
}

export const LeadPie: FC = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [statistic, setStatistic] = useState<iStatistic | null>(null);

    const fetchStatistic = async () => {
        setLoading(true);
        try {
            const data = await LeadApi.getStatistic();
            setStatistic({
                completed: data.completed,
                noShow: data.noShow,
                pending: data.pending
            });
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatistic();
    }, []);

    if (loading) return <Loading />;
    if (!statistic) return <></>;


    const chartData = {
        labels: ['Завершён', 'Отменён'],
        datasets: [{
            label: 'Статистика лидов',
            data: [statistic.completed, statistic.noShow],
            backgroundColor: [
                leadStatusesObj['completed']?.color || '#4CAF50',
                leadStatusesObj['no_show']?.color || '#F44336'
            ],
            borderColor: [
                leadStatusesObj['completed']?.color,
                leadStatusesObj['no_show'].color
            ],
            borderWidth: 2,
            hoverOffset: 15
        }]
    };

    // @ts-ignore
    const options: ChartOptions<'doughnut'> = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top' as const,
                labels: {
                    font: {
                        size: 14
                    },
                    padding: 20
                }
            },
            tooltip: {
                callbacks: {
                    label: function (tooltipItem) {
                        const label = tooltipItem.label || '';
                        const value = tooltipItem.raw as number;
                        const total = tooltipItem.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((value / total) * 100).toFixed(2);
                        return `${label}: ${value} (${percentage}%)`;
                    }
                }
            }
        },
        cutout: '60%'
    };

    return (
        <Flex className={cls.wrapper}>
            <div className={cls.pie}>
                <Doughnut
                    data={chartData}
                    options={options}
                />
            </div>
            <div className={cls.card}>
                <p className={cls.card__title}>Ожидают подтверждения: <span>{getDigitNumberFormat(statistic.pending)}</span></p>
            </div>
        </Flex>
    );
};