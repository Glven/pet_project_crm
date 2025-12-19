import type {ClientType} from "@/entities/Client";
import type {ServiceType} from "@/entities/Service";

export type confirmation_status = 'pending' | 'confirmed' | 'rejected'
export type attendance_status = 'unknown' | 'completed' | 'no_show'

export type LeadType = {
    id: string
    comment?: string
    total_price: number
    confirmation_status: confirmation_status
    attendance_status: attendance_status
    scheduled_at: Date
    client: ClientType
    services: ServiceType[]
}