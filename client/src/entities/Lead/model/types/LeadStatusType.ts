import type {attendance_status, confirmation_status} from "@/entities/Lead";

export type LeadStatusType = {
    status: confirmation_status | attendance_status,
    values: {
        locale: string
        color: string
        order: number
    }
}