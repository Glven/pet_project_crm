import {message} from "antd";
import {api} from "@/shared/api";
import type {ClientType} from "@/entities/Client";

class ClientApiService {
    async getAll(query: string|null, page: number) {
        try {
            const {data} = await api.get("/clients/all", {
                params: {
                    query,
                    page
                }
            });

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения клиентов')
        }
    }

    async addClient(clientData: Omit<ClientType, 'id'>): Promise<ClientType> {
        try {
            const {data} = await api.post("/clients/add", clientData);
            message.success('Клиент успешно добавлен');
            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка добавления клиента')
        }
    }

    async updateClient(clientData: ClientType): Promise<ClientType> {
        try {
            const {data} = await api.post('/clients/update', clientData);
            message.success('Клиент умпешно обновлен');
            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка обновления клиента')
        }
    }

    async deleteClient(id: string) {
        try {
            await api.get(`/clients/delete/${id}`);
            message.success('Клиент успешно удален');
        } catch (e) {
            this.handleError(e, 'Ошибка удаления клиента')
        }
    }

    async getClient(id: string): Promise<ClientType> {
        try {
            const {data} = await api.get(`/clients/client/${id}`);
            return data
        } catch (e) {
            this.handleError(e, 'Ошибка получения информации о клиенте');
        }
    }

    async searchClient(query: string|null): Promise<ClientType[]> {
        try {
            const {data} = await api.get('/clients/search', {
                params: {query}
            })

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка поиска клиента')
        }
    }

    async getAllClientsCount(): Promise<number> {
        try {
            const {data} = await api.get('/clients/all_clients_count');

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения статистики клиентов');
        }
    }

    private handleError(error: any, defaultMessage: string): void {

        const errorMessage = error.response?.data?.message ||
            error.message ||
            defaultMessage;

        message.error(errorMessage);
    }
}

export const ClientApi = new ClientApiService();
