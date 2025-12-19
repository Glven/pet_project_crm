const {Service} = require("../models/models");
const ApiError = require("../error/ApiError");
const {Op} = require("sequelize");

class ServiceController {

    async create (req, res, next) {
        try {
            const {title, description, duration, price} = req.body;

            if (!title) {
                return next(ApiError.badRequest('Необходимо ввести название услуги'));
            }
            if (!duration) {
                return next(ApiError.badRequest('Необходимо ввести время проведения услуги в минутах'));
            }
            if (!price) {
                return next(ApiError.badRequest('Необходимо ввести цену за услугу'));
            }

            const duplicate = await Service.findOne({where: {title}});

            if (duplicate) {
                return next(ApiError.badRequest('Данная услуга уже существует'))
            }

            const service = await Service.create({title, description, duration, price});
            return res.json(service);
        } catch (e) {
            return next(ApiError.badRequest(`Произошла ошибка: ${e}`));
        }
    }

    async getAll (req, res) {
        const services = await Service.findAll({
            order: [['createdAt', 'ASC']]
        });

        return res.json(services)
    }

    async getServicesByIds (req, res) {
        try {
            const {serviceIds} = req.body;

            const ids = serviceIds.map(id => typeof id === 'object' ? id.id : id);

            const services = await Service.findAll({
                where: {
                    id: ids
                }
            });

            return res.json(services);
        } catch (e) {
            return next(ApiError.internal(e))
        }
    }

    async getAllWithPagination (req, res) {
        let {query, page} = req.query;
        page = page || 1;
        const LIMIT = 6;
        const offset = page * LIMIT - LIMIT;

        let services;

        if (query) {
            services = await Service.findAndCountAll({
                where: {title: {[Op.iLike]: `%${query}%`}},
                offset,
                limit: LIMIT,
                order: [['createdAt', 'ASC']]
            });
        } else {
            services = await Service.findAndCountAll({
                offset,
                limit: LIMIT,
                order: [['createdAt', 'ASC']]
            });

        }

        return res.json(services);
    }

    async getOne (req, res, next) {
        const {id} = req.params;
        if (!id) {
            return next(ApiError.badRequest('Необходимо передать ID'));
        }

        const service = await Service.findOne({where: {id}});

        if (!service) {
            return next(ApiError.notFound('Услуга не найдена'));
        }

        return res.json(service);
    }

    async update (req, res, next) {
        try {
            const {id, title, description, duration, price} = req.body;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID'));
            }

            const service = await Service.findOne({where: {id}});

            if (!service) {
                return next(ApiError.notFound('Услуга не найдена'));
            }

            const duplicate = await Service.findOne({
                where: {
                    title,
                    id: {[Op.ne]: id}
                }
            });

            if (duplicate) {
                return next(ApiError.badRequest('Данная услуга уже существует'));
            }

            await service.update({
                title,
                description,
                duration,
                price
            })

            return res.json(service);


        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async delete (req, res, next) {
        const {id} = req.params;
        if (!id) {
            return next(ApiError.badRequest('Необходимо передать ID'));
        }

        await Service.destroy({where: {id}});

        return res.json('Удален');
    }

}

module.exports = new ServiceController();