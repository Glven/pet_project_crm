export type ServiceType = {
    id: string
    title: string
    description?: string
    duration: number
    price: number
    lead_service: {
        id: string
        price_at_moment: number
    }
}