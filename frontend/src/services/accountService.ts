import apiClient from "@/lib/apiClient";
import type { Role } from "@/services/authService";
import type { Page } from "@/types/Page";

export interface AccountDto {
    username: string,
    role: Role,
    email: string,
    createdAt: string
}

const API_CONSTANT = "/accounts";

export const accountService = {

    getAccountPage: (pageIndex: number, pageSize: number): Promise<Page<AccountDto>> =>
        apiClient.get(`${API_CONSTANT}`, { params: { pageIndex, pageSize } }),
}