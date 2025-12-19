import type {FC} from "react";
import {useState} from "react";
import {useNavigate} from "react-router";
import {AUTH_PAGE} from "@/shared/lib/config/paths.ts";
import cls from "./PasswordForgotPage.module.sass";
import {Button, Form, Input, Modal} from "antd";
import {Loading} from "@/shared/ui/Loading";
import {AdminApi} from "@/entities/Admin";

const PasswordForgotPage:FC = () => {

    const navigate = useNavigate();
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [form] = Form.useForm();
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const handleClose = () => navigate(AUTH_PAGE)

    const handleFinish = async(values: {email: string}) => {
        setIsLoading(true);
        try {
            const {email} = values;

            const data = await AdminApi.forgotPassword(email);

            setIsModalOpen(data.success || false);
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false);
            form.resetFields();
        }
    }

    if (isLoading) return <Loading/>

    return (
        <section className={cls.section}>
            <Modal
                footer={[]}
                closable={false}
                open={isModalOpen}
                className={cls.modal}
            >
                <h2 className={cls.modal__text}>Инструкция по сбросу пароля отправлена на указанную электронную почту</h2>
                <Button
                    type={"primary"}
                    onClick={handleClose}
                    className={cls.modal__btn}
                >
                    Закрыть
                </Button>
            </Modal>
            <Form
                className={cls.form}
                layout={"vertical"}
                form={form}
                onFinish={handleFinish}
            >
                <Form.Item
                    name={'email'}
                    label={<span className={cls.label}>Email</span>}
                    rules={[{
                        required: true,
                        message: "Необходимо ввести email"
                    }]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item>
                    <Button
                        className={cls.btn}
                        type={'primary'}
                        htmlType={"submit"}
                    >
                        Сбросить
                    </Button>
                </Form.Item>
            </Form>
        </section>
    )
}

export default PasswordForgotPage;