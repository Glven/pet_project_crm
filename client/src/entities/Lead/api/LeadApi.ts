import {message} from "antd";
import {api} from "@/shared/api";
import type {attendance_status, confirmation_status, LeadType} from "@/entities/Lead";

interface ILeadData {
    scheduled_at: Date
    serviceIds: string[]
    clientId: string
    comment: string|undefined
}

interface IUpdateLead {
    id: string,
    attendance_status: attendance_status
    confirmation_status: confirmation_status
}

class LeadApiService {

    async getAllLeads (start_date?: Date|null, end_date?: Date|null) {
        try {
            const {data} = await api.get('/leads/all', {
                params: {
                    start_date,
                    end_date
                }
            });

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения лидов')
        }
    }

    async getLeadsByClientId(clientId: string): Promise<LeadType[]> {
        try {
            const {data} = await api.get(`/leads/get_leads_by_client/${clientId}`);

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения записей у клиента');
        }
    }

    async getLeadByDate(date: string) {
        try {
            const {data} = await api.get('/leads/get_leads_by_date', {
                params: {
                    date
                }
            })

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения записей на эту дату');
        }
    }

    async createLead (LeadData: ILeadData): Promise<LeadType> {
        try {

            const {data} = await api.post('/leads/add', LeadData)

            message.success('Запись сохранена')

            return data;

        } catch (e) {
            this.handleError(e, 'Ошибка создания записи')
        }
    }

    async deleteLead (id: string) {
        try {
            await api.get(`/leads/delete/${id}`);

            message.success('Запись удалена')
        } catch (e) {
            this.handleError(e, 'Ошибка удаления записи')
        }
    }

    async updateLead (LeadData: IUpdateLead): Promise<LeadType> {
        try {
            const {data} = await api.post(`/leads/update`, LeadData);

            message.success('Запись обновлена');

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка обновления записи');
        }
    }

    async getStatistic() {
        try {
            const {data} = await api.get('/leads/statistic');

            return data;
        } catch (e) {
            this.handleError(e, 'Ошибка получения статистики записей');
        }
    }

    async getMonetary(start_date: Date, end_date: Date) {
        try {
            const {data} = await api.get('/leads/monetary', {
                params: {
                    start_date,
                    end_date
                }
            })

            return data
        } catch (e) {
            this.handleError(e, 'Ошибка получения денежной статистики')
        }
    }


    private handleError(error: any, defaultMessage: string): void {

        const errorMessage = error.response?.data?.message ||
            error.message ||
            defaultMessage;

        message.error(errorMessage);
    }

}

export const LeadApi = new LeadApiService();