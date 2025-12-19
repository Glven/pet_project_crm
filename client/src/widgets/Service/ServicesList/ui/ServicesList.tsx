import type {FC} from "react";
import {Card, List} from "antd";
import type {PaginationConfig} from "antd/lib/pagination";
import {DeleteService, EditService} from "@/features/Service/ServiceCardButtons";
import {memo} from "react";
import type {ServiceType} from "@/entities/Service";
import type {PaginationObjType} from "@/features/Pagination";
import cls from "./ServiceList.module.sass";
import {minutesToHours} from "@/shared/helpers/minutesToHours.ts";
import {getDigitNumberFormat} from "@/shared/helpers/getDigitNumberFormat.ts";

interface Props {
    services: ServiceType[]
    paginationObj: PaginationObjType
}

const ServicesListComp:FC<Props> = ({services, paginationObj}) => {

    const {page, handleChangePage, total} = paginationObj;



    return (
        <List
            dataSource={services}
            grid={{gutter: 20, column: 3}}
            pagination={{
                pageSize: 6,
                total: total,
                current: page,
                onChange: handleChangePage
            } as PaginationConfig}
            locale={{
                emptyText: 'Услуги отсутствуют'
            }}
            renderItem={(item: ServiceType) =>
                <List.Item key={item.id}>
                    <Card
                        title={item.title}
                        className={cls.list__item}
                        actions={[
                            <EditService service={item}/>,
                            <DeleteService id={item.id}/>
                        ]}
                    >
                        <p>Стоимость: <span>
                            {getDigitNumberFormat(item.price)}
                        </span> ₽</p>
                        <p>Продолжительность: <span>{minutesToHours(item.duration)}</span></p>
                        {item.description &&
                            <p>Описание: <span>{item.description}</span></p>
                        }
                    </Card>
                </List.Item>
            }
        />
    );
}

export const ServicesList = memo(ServicesListComp);