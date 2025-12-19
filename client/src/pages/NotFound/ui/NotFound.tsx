import cls from "./NotFound.module.sass";
import type {FC} from "react";
import {useNavigate} from "react-router";
import {MAIN_PAGE} from "@/shared/lib/config/paths.ts";
import {Button, Result} from "antd";

const NotFound:FC = () => {
    const navigate = useNavigate();

    const handleClick = () => navigate(MAIN_PAGE);

    const GoToMainPage = (
        <Button
            type={"primary"}
            onClick={handleClick}
        >
            На главную
        </Button>
    )

    return (
        <section className={cls.wrapper}>
            <Result
                status={"404"}
                title={"Страница не найдена"}
                extra={GoToMainPage}
            />
        </section>
    )
}

export default NotFound