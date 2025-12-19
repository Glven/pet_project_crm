import {useState} from "react";

export const usePagination = () => {
    const [total, setTotal] = useState<number>(0);
    const [page, setPage] = useState<number>(1);

    const handleChangePage = (page: number) => setPage(page);

    return {
        total,
        setTotal,
        page,
        handleChangePage,
    }
}