import {message} from "antd";
import {api} from "@/shared/api";
import type {ServiceType} from "@/entities/Service";

class ServiceApiService {

    async getAllServicesWithPagination(query: string|null, page: number) {
        try {
            const {data} = await api.get('/services/all_with_pagination', {
                params: {
                    query,
                    page,
                }
            });

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения услуг');
        }
    }

    async getAllServices() {
        try {
            const {data} = await api.get('/services/all');

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения услуг');
        }
    }

    async getServicesById(serviceIds: string[]): Promise<ServiceType[]> {
        try {
            const {data} = await api.post('/services/get_services_by_id', {serviceIds})

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения услуг')
        }
    }

    async getService(id: string): Promise<ServiceType> {
        try {
            const {data} = await api.get(`/services/service/${id}`);

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения информации об услуге');
        }
    }

    async addService(serviceData: Omit<ServiceType, 'id'>): Promise<ServiceType> {
        try {
            const {data} = await api.post('/services/add', serviceData);
            message.success('Услуга успешно добавлена');
            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка добавления услуги')
        }
    }

    async updateService(serviceData: ServiceType): Promise<ServiceType> {
        try {
            const {data} = await api.post('/services/update', serviceData);
            message.success('Услуга успшено обновлена');
            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка обновления услуги');
        }
    }

    async deleteService(id: string): Promise<void> {
        try {
            await api.get(`/services/delete/${id}`);
            message.success('Услуга успешно удалена');
        } catch (e) {
            this.handleError(e, 'Ошибка удаления услуги')
        }
    }

    private handleError(error: any, defaultMessage: string): void {

        const errorMessage = error.response?.data?.message ||
            error.message ||
            defaultMessage;

        message.error(errorMessage);
    }
}

export const ServiceApi = new ServiceApiService();