const {
    Lead,
    Client,
    Lead_Service,
    Service
} = require("../models/models");
const ApiError = require("../error/ApiError");
const {Op, Sequelize} = require("sequelize");
const sequelize = require("../db");

class LeadController {

    async create(req, res, next) {
        const transaction = await sequelize.transaction();

        try {
            const {
                comment,
                scheduled_at,
                clientId,
                serviceIds
            } = req.body;

            if (!scheduled_at) {
                return next(ApiError.badRequest('Необходимо выбрать дату записи'));
            }

            if (!clientId) {
                return next(ApiError.badRequest('Необходимо выбрать клиента'));
            }

            if (serviceIds && Array.isArray(serviceIds) && serviceIds.length > 0) {
                const services = await Service.findAll({
                    where: { id: serviceIds },
                    transaction
                });

                const foundIds = services.map(s => s.id);
                const missingIds = serviceIds.filter(id => !foundIds.includes(id));

                if (missingIds.length > 0) {
                    await transaction.rollback();
                    return next(ApiError.badRequest(`Услуги с ID ${missingIds.join(', ')} не найдены`));
                }

                const total_price = services.reduce((sum, service) =>
                    sum + Number(service.price || 0), 0
                );

                const lead = await Lead.create({
                    comment,
                    clientId,
                    total_price,
                    scheduled_at,
                    confirmation_status: 'pending'
                }, { transaction });

                const leadServicesData = services.map(service => ({
                    leadId: lead.id,
                    serviceId: service.id,
                    price_at_moment: service.price
                }));

                await Lead_Service.bulkCreate(leadServicesData, { transaction });

                await transaction.commit();

                const fullLead = await Lead.findByPk(lead.id, {
                    include: [
                        { model: Client, as: 'client' },
                        { model: Service, as: 'services' }
                    ]
                });

                return res.json({
                    success: true,
                    data: fullLead
                });

            } else {
                const lead = await Lead.create({
                    comment,
                    clientId,
                    total_price: 0,
                    scheduled_at,
                    confirmation_status: 'pending'
                }, { transaction });

                await transaction.commit();

                return res.json(lead);
            }

        } catch (error) {
            if (transaction && !transaction.finished) {
                await transaction.rollback();
            }

            console.error('Error in lead create:', error);
            return next(ApiError.internal(error));
        }
    }

    async monetaryStatistic(req, res, next) {
        try {
            const { start_date, end_date } = req.query;

            if (!start_date || !end_date) {
                return next(ApiError.badRequest('Необходимо ввести интервал времени'));
            }

            const leads = await Lead.findAll({
                attributes: [
                    [Sequelize.fn('DATE', Sequelize.col('scheduled_at')), 'date'],
                    [Sequelize.fn('SUM', Sequelize.col('total_price')), 'daily_amount'],
                    [Sequelize.fn('COUNT', Sequelize.col('id')), 'lead_count'],
                    [Sequelize.literal('SUM(total_price) / COUNT(id)'), 'average_amount']
                ],
                where: {
                    scheduled_at: {
                        [Op.between]: [start_date, end_date]
                    },
                    attendance_status: 'completed'
                },
                group: [Sequelize.fn('DATE', Sequelize.col('scheduled_at'))],
                order: [[Sequelize.fn('DATE', Sequelize.col('scheduled_at')), 'ASC']],
                raw: true
            });



            const formattedData = leads.map(item => ({
                date: item.date,
                daily_amount: parseFloat(item.daily_amount) || 0,
                lead_count: parseInt(item.lead_count) || 0,
                average_amount: parseFloat(item.average_amount) || 0
            }));

            return res.json({
                    daily: formattedData,
                    total: formattedData.reduce((sum, item) => sum + item.daily_amount, 0),
                    average: formattedData.length > 0
                        ? formattedData.reduce((sum, item) => sum + item.daily_amount, 0) / formattedData.length
                        : 0,
                    period: {
                        start_date,
                        end_date,
                        days_count: formattedData.length
                    }
            });

        } catch (e) {
            console.error('Monetary statistic error:', e);
            return next(ApiError.internal(e));
        }
    }

    async getLeadsByDate(req, res, next) {
        const includeOptions = [
            {model: Client, as: "client"},
            {model: Service, as: "services", through: { attributes: ['id', 'price_at_moment'] }}
        ]

        try {
            const {date} = req.query;

            if (!date) {
                return next(ApiError.badRequest('Необходимо ввести дату'));
            }

            const startDate = new Date(date);
            startDate.setHours(0, 0, 0, 0);

            const endDate = new Date(date);
            endDate.setHours(23, 59, 59, 999);

            const leads = await Lead.findAll({
                where: {
                    scheduled_at: {[Op.between]: [startDate, endDate]}
                },
                include: includeOptions
            })

            return res.json(leads);
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async getLeadsByClientId(req, res, next) {
        const includeOptions = [
            {model: Client, as: "client"},
            {model: Service, as: "services", through: { attributes: ['id', 'price_at_moment'] }}
        ]

        try {
            const {id} = req.params;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID клиента'));
            }

            const leads = await Lead.findAll({
                where: {clientId: id},
                include: includeOptions
            })

            return res.json(leads);

        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async leadSuccessStatistic(req, res, next) {
        try {
            const [completed, noShow, pending] = await Promise.all([
                Lead.count({ where: { attendance_status: 'completed' } }),
                Lead.count({ where: { attendance_status: 'no_show' } }),
                Lead.count({ where: { confirmation_status: 'pending' } })
            ]);

            return res.json({
                completed,
                noShow,
                pending
            })

        } catch (error) {
            return next(ApiError.internal(error))
        }
    }

    async getAll(req, res, next) {

        const {start_date, end_date} = req.query;

        const baseWhere = {};

        const order = [['updatedAt', 'DESC']]

        if (start_date || end_date) {
            baseWhere.scheduled_at = {};

            if (start_date) {
                baseWhere.scheduled_at[Op.gte] = start_date;
            }

            if (end_date) {
                baseWhere.scheduled_at[Op.lte] = end_date;
            }
        }

        const includeOptions = [
            {model: Client, as: "client"},
            {model: Service, as: "services", through: { attributes: ['id', 'price_at_moment'] }}
        ]

        const pendingWhere = { ...baseWhere, confirmation_status: 'pending' };
        const rejectedWhere = { ...baseWhere, confirmation_status: 'rejected', attendance_status: 'unknown' };
        const confirmedWhere = { ...baseWhere, confirmation_status: 'confirmed', attendance_status: 'unknown' };
        const completedWhere = { ...baseWhere, attendance_status: 'completed' };
        const noShowWhere = { ...baseWhere, attendance_status: 'no_show' };

        try {
            const [
                pendingLeads,
                rejectedLeads,
                confirmedLeads,
                completedLeads,
                noShowLeads
            ] = await Promise.all([
                Lead.findAll({ where: pendingWhere, include: includeOptions, order }),
                Lead.findAll({ where: rejectedWhere, include: includeOptions, order }),
                Lead.findAll({ where: confirmedWhere, include: includeOptions, order }),
                Lead.findAll({ where: completedWhere, include: includeOptions, order }),
                Lead.findAll({ where: noShowWhere, include: includeOptions, order })
            ]);

            return res.json({
                success: true,
                data: {
                    pending: pendingLeads,
                    confirmed: confirmedLeads,
                    rejected: rejectedLeads,
                    no_show: noShowLeads,
                    completed: completedLeads,
                }
            });
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async getOne(req, res, next) {
        let lead;
        const includeOptions = [
            {model: Client, as: "client"},
            {model: Service, as: "services", through: { attributes: ['id', 'price_at_moment'] }}
        ];

        try {
            const {id} = req.params;

            if (!id) {
                return next(ApiError('Необходимо передать ID'));
            }

            lead = await Lead.findOne({
                where: {id},
                include: includeOptions
            })

            if (!lead) {
                return next(ApiError.notFound('Произошла ошибка получения лида'));
            }

            return res.json(lead);

        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async update(req, res, next) {
        const includeOptions = [
            {model: Client, as: "client"},
            {model: Service, as: "services", through: { attributes: ['id', 'price_at_moment'] }}
        ]

        try {
            const {
                id,
                confirmation_status,
                attendance_status,
            } = req.body;

            if (!id) {
                return next(ApiError('Необходимо передать ID'));
            }

            const lead = await Lead.findOne({
                where: {id},
                include: includeOptions
            });

            if (!lead) {
                return next(ApiError.notFound('Лид не найден'));
            }

            await lead.update({
                confirmation_status,
                attendance_status,
            });

            return res.json(lead);


        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async delete(req, res, next) {
        try {
            const {id} = req.params;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID'));
            }

            await Lead.destroy({where: {id}});

            return res.json('Удален')
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async deleteServiceFromLead (req, res, next) {
        try {
            const {id} = req.params;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID'));
            }

            const leadService = await Lead_Service.findOne({where: {id}});

            if (!leadService) {
                return next(ApiError.notFound('Связь услуги с лидом не найдена'));
            }

            const lead = await Lead.findOne({where: {id: leadService.leadId}});

            await lead.update({
                total_price: Number(lead.total_price) - Number(leadService.price_at_moment)
            });


            await Lead_Service.destroy({where: {id}});

            return res.json(leadService);
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

}

module.exports = new LeadController();
