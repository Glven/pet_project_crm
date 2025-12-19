import type {FC} from "react";
import {Input} from "antd";
import {memo, useState} from "react";
import "./SearchInput.sass";

interface Props {
    placeholder?: string
    handleChange: (value: string|null) => void
    value: string|null
}

const SearchInputComp:FC<Props> = ({handleChange, placeholder = 'Поиск', value}) => {

    return (
        <div className={'custom-input'}>
            <Input
                placeholder={placeholder}
                onChange={e => handleChange(e.target.value)}
                value={value}
                allowClear
            />
        </div>
    )
}

export const SearchInput = memo(SearchInputComp)