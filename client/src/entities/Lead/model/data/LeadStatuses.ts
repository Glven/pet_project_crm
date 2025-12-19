import type {LeadStatusType} from "@/entities/Lead";

export const confirmationStatuses: LeadStatusType[] = [
    {
        status: "pending",
        values: {
            locale: "Ожидает подтверждения",
            color: "#ff8c00",
            order: 0
        },
    },
    {
        status: 'confirmed',
        values: {
            locale: "Подтверждён",
            color: "#c8ff00",
            order: 1,
        },
    },
    {
        status: 'rejected',
        values: {
            locale: "Не подтверждён",
            color: "#ff6200",
            order: 4
        }
    }
]

export const attendanceStatuses: LeadStatusType[] = [
    {
        status: "completed",
        values: {
            locale: "Завершён",
            color: "#9dff00",
            order: 3,
        }
    },
    {
        status: "no_show",
        values: {
            locale: "Отменён",
            color: "#ff3700",
            order: 5
        }
    }
]

export const allLeadStatuses: LeadStatusType[] = [
    ...confirmationStatuses,
    ...attendanceStatuses
].sort((a, b) => a.values.order - b.values.order);

export const leadStatusesObj = {};

for (const item of allLeadStatuses) {
    leadStatusesObj[item.status] = item.values
}
