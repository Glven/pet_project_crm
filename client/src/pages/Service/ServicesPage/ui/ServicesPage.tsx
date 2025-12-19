import type {FC} from "react";
import cls from "./ServicesPage.module.sass";
import {SearchInput} from "@/features/Search/SearchInput";
import {ServicesList} from "@/widgets/Service/ServicesList";
import {useServicesPage} from "@/pages/Service/ServicesPage";
import {AddServiceButton} from "@/features/Service/AddServiceButton";
import {Loading} from "@/shared/ui/Loading";

const ServicesPage:FC = () => {

    const {
        searchObj,
        services,
        isLoading,
        paginationObj
    } = useServicesPage();

    return (
        <section className={cls.section}>
            <SearchInput
                handleChange={searchObj.handleSearch}
                value={searchObj.searchText}
                placeholder={'Поиск услуг'}
            />
            <AddServiceButton/>
            {isLoading ?
                <Loading autoHeight/> :
                <ServicesList
                    services={services}
                    paginationObj={paginationObj}
                />
            }
        </section>
    )
}

export default ServicesPage