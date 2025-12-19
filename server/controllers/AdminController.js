const ApiError = require("../error/ApiError");
const bcrypt = require("bcrypt");
const {Admin} = require("../models/models");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const {sendMail} = require("../utils/email");

const generateJwt = (id, email) => {
    return jwt.sign(
        {id, email},
        process.env.SECRET_KEY,
        {
            expiresIn: '24h'
        }
    );
}

class AdminController {
    async registration(req, res, next){
        try {
            const {
                email,
                password,
                surname,
                name,
                patronymic
            } = req.body;

            if (!email || !password) {
                return next(ApiError.badRequest('Необходимо ввести почту и пароль'));
            }

            const duplicate = await Admin.findOne({
                where: {email}
            })

            if (duplicate) {
                return next(ApiError.badRequest('Пользователь с таким email уже существует'));
            }

            const password_hash = await bcrypt.hash(password, 5);
            const token = crypto.randomBytes(32).toString('hex');

            await Admin.create({
                email,
                password_hash,
                surname,
                name,
                patronymic,
                isVerified: false,
                verificationToken: token,
            });

            await sendMail(
                email,
                "Подтвердите email",
                '',
                `<div>
                      <p>Для подтверждения электронной почты, перейдите по ссылке ниже</p>
                      <a href="http://localhost:5173/registration/verify/${token}">Подтвердить</a>
                      </div>`
            )

            return res.json({success: true});
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async verify(req, res, next) {
        try {
            const { token } = req.params;

            const admin = await Admin.findOne({
                where: { verificationToken: token }
            });

            if (!admin) {
                return next(ApiError.badRequest('Неверный токен'))
            }

            admin.isVerified = true;
            admin.verificationToken = null;
            await admin.save();

            res.json({success: true})

        } catch (e) {
            next(ApiError.internal(e));
        }
    }

    async login(req, res, next){
        try {
            const {email, password} = req.body;

            if (!email || !password) {
                return next(ApiError.badRequest('Необходимо ввести email и пароль'));
            }

            const admin = await Admin.findOne({
                where: {email}
            })

            if (!admin) {
                return next(ApiError.badRequest('Пользователь с таким email не найден'));
            }

            if (!admin.isVerified) {
                return next(ApiError.badRequest('Подтвердите email'))
            }

            let comparePassword = bcrypt.compareSync(password, admin.password_hash);

            if (!comparePassword) {
                return next(ApiError.badRequest('Пароль неверный'));
            }

            const token = generateJwt(admin.id, admin.email);
            return res.json({token});
        } catch (e) {
            return next(ApiError.internal(e));
        }
    }

    async forgotPassword(req, res, next) {
        try {
            const { email } = req.body;

            const admin = await Admin.findOne({
                where: { email }
            });

            if (!admin) {
                return next(ApiError.badRequest('Пользователь с такой почтой не найден'))
            }

            const resetToken = crypto.randomBytes(32).toString('hex');
            admin.verificationToken = resetToken;
            await admin.save();


            await sendMail(
                email,
                "Сброс пароля",
                '',
                `<div>
                      <p>Для сброса пароля, перейдите по ссылке ниже</p>
                      <a href="http://localhost:5173/reset_password/${resetToken}">Сбросить пароль</a>
                      </div>`
            );

            return res.json({success: true});

        } catch (e) {
            next(ApiError.internal(e));
        }
    }

    async resetPassword(req, res, next) {
        try {
            const { token } = req.params;
            const { password } = req.body;

            const admin = await Admin.findOne({
                where: { verificationToken: token }
            });

            if (!admin) {
                return next(ApiError.badRequest('Неверный токен'));
            }


            admin.password_hash = await bcrypt.hash(password, 5);
            admin.verificationToken = null;
            await admin.save();

            return res.json({ success: true });

        } catch (e) {
            next(ApiError.internal(e));
        }
    }

    async check(req, res){
        const token = generateJwt(req.admin.id, req.admin.email);
        return res.json({token});
    }
}

module.exports = new AdminController();