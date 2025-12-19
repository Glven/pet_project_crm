const {Client} = require("../models/models");
const ApiError = require("../error/ApiError");
const {Op} = require("sequelize");

class ClientController {

    async create (req, res, next) {
        try {
            const {
                surname,
                name,
                patronymic,
                email,
                phone,
                details
            } = req.body;

            if (!surname || !name) {
                return next(ApiError.badRequest('Необходимо ввести фамилию и имя'));
            }

            if (!email) {
                return next(ApiError.badRequest('Необхоидмо ввести Email'));
            }

            if (!phone) {
                return next(ApiError.badRequest('Необходимо ввести номер телефона'));
            }

            const duplicate = await Client.findOne({
                where: {
                    [Op.or]: [
                        {email},
                        {phone}
                    ]
                }
            });

            if (duplicate) {
                return next(ApiError.badRequest('Клиент с таким Email или телефоном уже внесен в базу клиентов'));
            }

            const client = await Client.create({
                surname,
                name,
                patronymic,
                email,
                phone,
                details,
                fullName: [surname, name, patronymic].filter(Boolean).join(' ')
            })

            return res.json(client);
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async getAll (req, res) {
        let {query, page} = req.query;
        let clients;
        const LIMIT = 5;
        page = page || 1;
        const offset = page * LIMIT - LIMIT;

        if (!query) {
            clients = await Client.findAndCountAll({
                limit: LIMIT,
                offset,
                order: [['createdAt', 'ASC']]
            });
        } else {
            clients = await Client.findAndCountAll({
                where: {fullName: {[Op.iLike]: `%${query}%`}},
                limit: LIMIT,
                offset,
                order: [['createdAt', 'ASC']]
            })
        }

        return res.json(clients);
    }

    async getAllClientsCount (req, res) {
        const clients = await Client.count();

        return res.json(clients)
    }

    async searchClient (req, res) {
        let {query} = req.query;

        let clients = [];

        if (query) {
            clients = await Client.findAll({
                where: {fullName: {[Op.iLike]: `%${query}%`}},
                order: [['createdAt', 'ASC']]
            })
        } else {
            clients = [];
        }

        return res.json(clients);
    }

    async update (req, res, next) {
        try {
            const {
                id,
                surname,
                name,
                patronymic,
                email,
                phone,
                details
            } = req.body;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID'));
            }

            const client = await Client.findOne({where: {id}});

            if (!client) {
                return next(ApiError.notFound('Клиент не найден'));
            }

            if (!email) {
                return next(ApiError.badRequest('Необхоидмо ввести Email'));
            }

            if (!phone) {
                return next(ApiError.badRequest('Необходимо ввести номер телефона'));
            }

            const duplicate = await Client.findOne({
                where: {
                    [Op.or]: [
                        {email},
                        {phone}
                    ],
                    id: {[Op.ne]: id}
                }
            });

            if (duplicate) {
                return next(ApiError.badRequest('Клиент с таким Email или телефоном уже внесен в базу клиентов'));
            }

            await client.update({
                surname,
                name,
                patronymic,
                email,
                phone,
                details,
                fullName: [surname, name, patronymic].filter(Boolean).join(' ')
            });

            return res.json(client);
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async getOne (req, res, next) {
        try {
            const {id} = req.params;

            if (!id) {
                return next(ApiError.badRequest('Необходимо передать ID'));
            }

            const client = await Client.findOne({where: {id}});

            if (!client) {
                return next(ApiError.notFound('Клиент не найден'));
            }

            return res.json(client);
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async delete (req, res, next) {
        const {id} = req.params;

        if (!id) {
            return next(ApiError.badRequest('Необходимо передать ID'));
        }

        await Client.destroy({where: {id}});

        return res.json("Удален");
    }

}

module.exports = new ClientController();