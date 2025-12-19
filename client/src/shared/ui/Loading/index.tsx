import type {FC} from "react";
import cls from "./Loading.module.sass"
import {Spin} from "antd";
import {LoadingOutlined} from "@ant-design/icons";
import {clsx} from "clsx";


interface Props {
    autoHeight?: boolean;
}

export const Loading:FC<Props> = ({autoHeight}) => {
    return (
        <section className={clsx(
            cls.wrapper,
            autoHeight && cls.wrapperAutoHeight
        )}>
            <Spin
                indicator={
                    <LoadingOutlined
                        spin
                        className={cls.icon}
                    />
                }
            />
        </section>
    )
}