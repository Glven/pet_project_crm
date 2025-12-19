import {useSetMenuKey} from "@/features/Layout/Sidebar/SidebarMenu";
import {useSearch} from "@/features/Search";
import {usePagination} from "@/features/Pagination";
import type {PaginationObjType} from "@/features/Pagination";
import {useEffect, useState} from "react";
import type {ServiceType} from "@/entities/Service";
import {debounce} from "@/shared/helpers/debounce.ts";
import {useEditStore} from "@/features/EditFlag";
import {ServiceApi} from "@/entities/Service";

export const useServicesPage = () => {
    useSetMenuKey('services');
    const {searchText, handleSearch} = useSearch();
    const {isEdit, setIsEdit} = useEditStore(state => state);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [services, setServices] = useState<ServiceType[]>([]);
    const {
        page,
        handleChangePage,
        total,
        setTotal
    } = usePagination();

    useEffect(() => {
        if (!searchText) return;

        handleChangePage(1);
    }, [searchText]);

    const fetchServices = async(query: string|null) => {
        try {
            const data = await ServiceApi.getAllServicesWithPagination(query, page);

            setServices(data.rows);
            setTotal(data.count);
            setIsEdit(false);
        } catch {} finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        setIsLoading(true);
        debounce(() => fetchServices(searchText), 750)();
    }, [searchText, page]);

    useEffect(() => {
        if (!isEdit) return;
        setIsLoading(true);
        debounce(() => fetchServices(searchText), 750)();
    }, [isEdit]);

    return {
        paginationObj: {
            page,
            handleChangePage,
            total
        } as PaginationObjType,
        searchObj: {
            searchText,
            handleSearch
        },
        services,
        isLoading
    }

}