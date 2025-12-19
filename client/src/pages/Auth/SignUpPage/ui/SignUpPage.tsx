import type {FC} from "react";
import cls from "./SignUpPage.module.sass";
import {Button, Form, Input, Modal} from "antd";
import {EyeInvisibleOutlined, EyeTwoTone} from "@ant-design/icons";
import {clsx} from "clsx";
import {AdminApi} from "@/entities/Admin";
import {useState} from "react";
import {Loading} from "@/shared/ui/Loading";
import {useNavigate} from "react-router";
import {AUTH_PAGE} from "@/shared/lib/config/paths.ts";

interface FormData {
    surname: string;
    name: string
    patronymic: string|null
    email: string
    password: string
}

const SignUpPage:FC = () => {

    const [form] = Form.useForm();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const navigate = useNavigate();


    const handleClose = () => {
        navigate(AUTH_PAGE);
    }

    const handleFinish = async(values: FormData) => {
        setIsLoading(true);
        const {
            surname,
            name,
            email,
            password: password_hash,
            patronymic,
        } = values;

        try {
            const data = await AdminApi.registration({
                email,
                surname,
                name,
                patronymic,
                password_hash
            });

            if (!data) return;
            setIsModalOpen(data.success || false);
        } catch (e) {

        } finally {
            form.resetFields();
            setIsLoading(false);
        }
    }

    if (isLoading) return <Loading/>

    return (
        <section className={cls.wrapper}>
            <Modal
                footer={[]}
                closable={false}
                open={isModalOpen}
                className={cls.modal}
            >
                <h2 className={cls.modal__title}>Благодарим за регистрацию!</h2>
                <p className={cls.modal__text}>Для завершения регистрации, пожалуйста, подтвердите, указанный вами, адрес электронной почты</p>
                <Button
                    type={"primary"}
                    onClick={handleClose}
                    className={cls.modal__btn}
                >
                    Закрыть
                </Button>
            </Modal>
            <Form
                layout={'vertical'}
                form={form}
                onFinish={handleFinish}
                className={cls.form}
            >
                <Form.Item
                    name={'surname'}
                    label={<span className={cls.label}>Фамилия</span>}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    name={'name'}
                    label={<span className={cls.label}>Имя</span>}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    name={'patronymic'}
                    label={<span className={cls.label}>Отчество</span>}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    name={'email'}
                    label={<span className={cls.label}>Email</span>}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    name={'password'}
                    label={<span className={cls.label}>Пароль</span>}
                    rules={[{
                        required: true,
                        message: 'Поле необходимо заполнить'
                    }]}
                >
                    <Input.Password
                        iconRender={() => null}
                    />
                </Form.Item>
                <Form.Item
                    name={'repeat_password'}
                    dependencies={['password']}
                    label={<span className={cls.label}>Повторите пароль</span>}
                    rules={[
                        {
                            required: true,
                            message: 'Поле необходимо заполнить'
                        },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('password') === value) {
                                    return Promise.resolve();
                                }
                                return Promise.reject(new Error('Пароли не совпадают'));
                            },
                        }),
                    ]}
                >
                    <Input.Password iconRender={() => null}/>
                </Form.Item>
                <Form.Item>
                    <Button
                        type={"primary"}
                        htmlType={'submit'}
                        className={clsx(cls.btn)}
                    >
                        Регистрация
                    </Button>
                </Form.Item>
            </Form>
        </section>
    )
}

export default SignUpPage