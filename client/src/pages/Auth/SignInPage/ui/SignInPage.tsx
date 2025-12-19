import type {FC} from "react";
import cls from "./SignInPage.module.sass";
import {Button, Flex, Form, Input} from "antd";
import {EyeInvisibleOutlined, EyeTwoTone} from "@ant-design/icons";
import {clsx} from "clsx";
import {useNavigate} from "react-router";
import {PASSWORD_FORGOT_PAGE, REGISTRATION_PAGE} from "@/shared/lib/config/paths.ts";
import {AdminApi, useAdminStore} from "@/entities/Admin";

interface FormData {
    email: string
    password: string
}

export const SignInPage:FC = () => {

    const navigate = useNavigate();
    const [form] = Form.useForm();
    const setIsAuth = useAdminStore(state => state.setIsAuth)

    const handleFinish = async(values: FormData) => {
        try {
            const data = await AdminApi.login(values);

            if (!data || !data.token) return;

            setIsAuth(true);
            localStorage.setItem('token', data.token);
            form.resetFields();
        } catch (e) {
            console.error(e);
        }
    }

    const handleClickRegistration = () => navigate(REGISTRATION_PAGE);

    return (
        <section className={cls.wrapper}>
            <Form
                onFinish={handleFinish}
                form={form}
                layout={"vertical"}
                className={cls.form}
            >
                <Form.Item
                    name={'email'}
                    label={<span className={cls.label}>Email</span>}
                    rules={[{
                        required: true,
                        message: 'Необходимо ввести почту'
                    }]}
                >
                    <Input/>
                </Form.Item>
                <Form.Item
                    name={'password'}
                    label={<span className={cls.label}>Пароль</span>}
                    rules={[{
                        required: true,
                        message: 'Необходимо ввести пароль'
                    }]}
                >
                    <Input.Password
                        iconRender={visible => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
                    />
                </Form.Item>
                <Flex className={cls.buttons}>
                        <Button
                            className={clsx(cls.btn)}
                            type={"primary"}
                            htmlType={'submit'}
                        >
                            Войти
                        </Button>
                        <Button
                            className={cls.btn}
                            type={"primary"}
                            onClick={handleClickRegistration}
                        >
                            Регистрация
                        </Button>
                </Flex>
                <Button
                    type={"link"}
                    className={cls.forgot}
                    size={"small"}
                    onClick={() => navigate(PASSWORD_FORGOT_PAGE)}
                >
                    Забыли пароль?
                </Button>
            </Form>
        </section>
    )
}