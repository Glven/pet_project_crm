import type {Dayjs} from "dayjs";

export type DateFilterType = {
    filterStartDate: Date|null
    filterEndDate: Date|null
    handleChangeStartDate: (value: Dayjs|null) => void
    handleChangeEndDate: (value: Dayjs|null) => void
}