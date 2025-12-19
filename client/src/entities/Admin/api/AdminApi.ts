import {message} from "antd";
import type {AdminType} from "@/entities/Admin";
import {api, publicApi} from "@/shared/api";

type LoginDataType = {
    email: string
    password: string
}

class AdminApiService {

    async registration(adminData: Omit<AdminType, 'id' | 'isVerified'>) {
        try {
            const {surname, name, password_hash, patronymic, email} = adminData;
            const {data} = await publicApi.post('/admin/registration', {
                email,
                surname,
                name,
                patronymic,
                password: password_hash
            });

            return data
        } catch (e) {
            this.handleError(e, 'Ошибка регистрации')
        }
    }

    async check () {
        try {
            const {data} = await api.get('/admin/auth');

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка авторизации')
        }
    }

    async login (loginData: LoginDataType) {
        try {
            const {data} = await publicApi.post('/admin/login', loginData);

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка авторизации');
        }
    }

    async verify(token: string) {
        try {
            const {data} = await publicApi.get(`/admin/verify/${token}`);

            return data
        } catch (e) {
            this.handleError(e, 'Ошибка верификации');
        }
    }

    async forgotPassword(email: string) {
        try {
            const {data} = await publicApi.post(`/admin/forgot_password/`, {email});

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка сброса пароля');
        }
    }

    async resetPassword(token: string, password: string) {
        try {
            const {data} = await publicApi.post(`/admin/reset_password/${token}`, {password});

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка сброса пароля');
        }
    }

    private handleError(error: any, defaultMessage: string): void {

        const errorMessage = error.response?.data?.message ||
            error.message ||
            defaultMessage;

        message.error(errorMessage);
    }
}

export const AdminApi = new AdminApiService();