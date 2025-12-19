export type AdminType = {
    id: string
    surname: string
    name: string
    patronymic: string|null
    email: string
    password_hash: string
    isVerified: boolean
}