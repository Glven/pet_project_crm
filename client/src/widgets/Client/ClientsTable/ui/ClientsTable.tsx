import type {FC} from "react";
import {Table} from "antd";
import type {TablePaginationConfig, TableProps} from "antd/lib";
import {ClientTableButtons} from "@/features/Client/ClientTableButtons";
import type {ClientType} from "@/entities/Client";
import {memo} from "react";
import type {PaginationObjType} from "@/features/Pagination";

interface Props {
    clients: ClientType[];
    isLoading: boolean,
    paginationObj: PaginationObjType
}

const ClientsTableComp:FC<Props> = ({clients, isLoading, paginationObj}) => {


    const {page, handleChangePage, total} = paginationObj;

    const columns: TableProps['columns'] = [
        {
            title: 'Фамилия',
            dataIndex: 'surname',
        },
        {
            title: 'Имя',
            dataIndex: 'name',
        },
        {
            title: 'Отчество',
            dataIndex: 'patronymic'
        },
        {
            title: 'Телефон',
            dataIndex: 'phone'
        },
        {
            title: 'Действия',
            render: (_, record) => <ClientTableButtons id={record.id}/>,
            width: 150
        }
    ]

    return <Table
        columns={columns}
        dataSource={clients}
        pagination={{
            total: total,
            pageSize: 5,
            current: page,
        } as TablePaginationConfig}
        onChange={e => {
            // @ts-ignore
            handleChangePage(e.current);
        }}
        rowKey={(record: ClientType) => record.id}
        loading={isLoading}
        locale={{
            emptyText: 'Клиенты отсутствуют'
        }}
    />
}

export const ClientsTable = memo(ClientsTableComp);