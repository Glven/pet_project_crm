import dayjs, {type Dayjs} from "dayjs";

export const useGetRange = () => {

    const getWeek = () => {
        const date = dayjs();
        const dayOfWeek = date.day();

        const diff = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;

        const start = date.add(diff, 'day').startOf('day') as Dayjs;
        const end = start.add(6, 'day').endOf('day') as Dayjs;

        return {
            start,
            end
        }
    }

    const getCurrentMonth = (): { start: Dayjs; end: Dayjs } => {
        const date = dayjs();
        const start = date.startOf('month').startOf('day');
        const end = date.endOf('month').endOf('day');

        return { start, end };
    };

    const getLastMonth = (): { start: Dayjs; end: Dayjs } => {
        const date = dayjs();
        const start = date.subtract(1, 'month').startOf('month').startOf('day');
        const end = date.subtract(1, 'month').endOf('month').endOf('day');

        return { start, end };
    };


    return {
        getWeek,
        getCurrentMonth,
        getLastMonth,
    }
}