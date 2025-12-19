import type {LeadType} from "@/entities/Lead";
import {create} from "zustand";
import {shallow} from "zustand/shallow";

interface Store {
    lead: LeadType|null
    setLead: (lead: LeadType|null) => void
    isLeadAdd: boolean
    setIsLeadAdd: (isLeadAdd: boolean) => void
}

const store = create<Store>(set => ({
    lead: null,
    setLead: (lead: LeadType|null) => set({lead}),
    isLeadAdd: false,
    setIsLeadAdd: isLeadAdd => set({isLeadAdd}),
}))

type UseLeadStore = <T>(selector: (state: Store) => T) => T
// @ts-ignore
export const useLeadStore:UseLeadStore = selector => store(selector, shallow)