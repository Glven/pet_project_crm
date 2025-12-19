import {useState} from "react";

export const useSearch = () => {
    const [searchText, setSearchText] = useState<string|null>(null);

    const handleSearch = (text: string|null) => setSearchText(text);

    return {
        searchText,
        handleSearch,
    }
}