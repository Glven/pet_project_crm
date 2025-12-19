import type {FC} from "react";
import cls from "./SignUpVerifyPage.module.sass";
import {Button, Flex, Result} from "antd";
import {useNavigate, useParams} from "react-router";
import {useEffect, useMemo, useState} from "react";
import {Loading} from "@/shared/ui/Loading";
import {AUTH_PAGE} from "@/shared/lib/config/paths.ts";
import {AdminApi} from "@/entities/Admin";

const SignUpVerifyPage:FC = () => {

    const navigate = useNavigate();
    const {token} = useParams();
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isVerified, setIsVerified] = useState<boolean>(false);


    const verifyAdmin = async(token: string) => {
        setIsLoading(true);
        try {
            const data = await AdminApi.verify(token);

            console.log(data);

            if (!data) return;

            setIsVerified(data.status || false);
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        if (!token) return;
        verifyAdmin(token);
    }, [token]);

    if (isLoading) return <Loading/>

    const onAuthPageButton = (
        <Button
            type={"primary"}
            onClick={() => navigate(AUTH_PAGE)}
        >
            На страницу авторизации
        </Button>
    )

    return (
        <section className={cls.section}>
            {!token ?
                <Result
                    status={'404'}
                    title={'Токен не найден'}
                    extra={onAuthPageButton}
                /> : <Flex
                    className={cls.section__wrapper}
                >
                    <h2>Электронный адрес успешно подтверждён</h2>
                    {onAuthPageButton}
                </Flex>
            }
        </section>
    )
}

export default SignUpVerifyPage
