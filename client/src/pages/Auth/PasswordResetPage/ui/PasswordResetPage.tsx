import type {FC} from "react";
import cls from "./PasswordResetPage.module.sass";
import {Button, Form, Input, message, Modal} from "antd";
import {useNavigate, useParams} from "react-router";
import {useState} from "react";
import {AdminApi} from "@/entities/Admin";
import {Loading} from "@/shared/ui/Loading";
import {AUTH_PAGE} from "@/shared/lib/config/paths.ts";

const PasswordResetPage:FC = () => {

    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const {token} = useParams();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleFinish = async(values: {password: string}) => {
        if (!token) {
            message.error('Не удается получить токен');
            return;
        }
        setIsLoading(true);
        try {
            const data = await AdminApi.resetPassword(token, values.password)

            if (!data) return;

            setIsModalOpen(data.success || false);
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false);
        }
    }

    if (isLoading) return <Loading/>

    return (
        <section className={cls.section}>
            <Modal
                open={isModalOpen}
                footer={[]}
                closable={false}
                className={cls.modal}
            >
                <h2 className={cls.modal__text}>Пароль успешно сброшен</h2>
                <Button
                    onClick={() => navigate(AUTH_PAGE)}
                    type={"primary"}
                    className={cls.modal__btn}
                >
                    Закрыть
                </Button>
            </Modal>
            <Form
                layout={"vertical"}
                form={form}
                className={cls.form}
                onFinish={handleFinish}
            >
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
                        className={cls.btn}
                        htmlType={'submit'}
                    >
                        Изменить
                    </Button>
                </Form.Item>
            </Form>
        </section>
    )
}

export default PasswordResetPage