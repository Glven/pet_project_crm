import {FC} from "react";
import {Button, Result} from "antd";
import {useNavigate} from "react-router";
import {MAIN_PAGE} from "@/shared/lib/config/paths.ts";
import cls from "./ErrorFallback.module.sass";

export const ErrorFallback:FC = () => {
    const navigate = useNavigate();

    const handleClick = () => {
        navigate(MAIN_PAGE);
    }

    const goToMainPageButton = (
        <Button
            type={"primary"}
            onClick={handleClick}
        >
            Вернуться на главную
        </Button>
    )

    return <div className={cls.wrapper}>
        <Result
            status={'error'}
            title={'Ошибка'}
            subTitle={'Произошла непредвиденная ошибка'}
            extra={goToMainPageButton}
        />
    </div>
}