import type {FC} from "react";
import {ClientsTable} from "@/widgets/Client/ClientsTable";
import {SearchInput} from "@/features/Search/SearchInput";
import cls from "./ClientsPage.module.sass"
import {useClientPage} from "@/pages/Client/ClientsPage";
import {AddClientButton} from "@/features/Client/AddClientButton";
import {ClientDrawer} from "@/features/Client/ClientDrawer";

const ClientsPage:FC = () => {
    const {
        clients,
        searchObj,
        isLoading,
        paginationObj
    } = useClientPage();

    return (
        <section className={cls.section}>
            <ClientDrawer/>
            <SearchInput
                handleChange={searchObj.handleSearch}
                placeholder={'Найти клиента'}
                value={searchObj.searchText}
            />
            <AddClientButton/>
            <ClientsTable
                paginationObj={paginationObj}
                clients={clients}
                isLoading={isLoading}
            />
        </section>
    );
}

export default ClientsPage