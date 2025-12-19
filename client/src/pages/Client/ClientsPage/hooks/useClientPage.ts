import {useSetMenuKey} from "@/features/Layout/Sidebar/SidebarMenu";
import {useCallback, useEffect, useState} from "react";
import {message} from "antd";
import {ClientApi} from "@/entities/Client/api/ClientApi.ts";
import type {ClientType} from "@/entities/Client";
import {useEditStore} from "@/features/EditFlag";
import {debounce} from "@/shared/helpers/debounce.ts";
import {useSearch} from "@/features/Search";
import {usePagination} from "@/features/Pagination";
import type {PaginationObjType} from "@/features/Pagination";

export const useClientPage = () => {
    useSetMenuKey('clients');
    const {isEdit, setIsEdit} = useEditStore(state => state);
    const [clients, setClients] = useState<ClientType[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const {handleSearch, searchText} = useSearch();
    const {
        total,
        setTotal,
        page,
        handleChangePage,
    } = usePagination();

    const fetchClients = async(query: string|null) => {
        try {
            const data = await ClientApi.getAll(query, page);

            setClients(data.rows);
            setTotal(data.count);
            setIsEdit(false);
        } catch (e) {
            message.error(e);
        } finally {
            setIsLoading(false);
        }
    }


    useEffect(() => {
        if (!searchText) return;

        handleChangePage(1);
    }, [searchText]);


    useEffect(() => {
        setIsLoading(true);
        debounce(() => fetchClients(searchText), 750)();
    }, [searchText, page]);

    useEffect(() => {
        if (!isEdit) return;
        setIsLoading(true);
        debounce(() => fetchClients(searchText), 750)();
    }, [isEdit]);

    return {
        clients,
        isLoading,
        searchObj: {
            handleSearch,
            searchText,
        },
        paginationObj: {
            handleChangePage,
            page,
            total
        } as PaginationObjType
    }

}