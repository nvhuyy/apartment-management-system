import apiClient from "@/lib/apiClient";
import type { ResBody } from "@/types/api";
import type { Page } from "@/types/Page";

export type RepairType = "ELECTRICAL" | "WATER" | "ELEVATOR" | "INTERNET" | "OTHER";   // DRY, chỉ cần sửa 1 chỗ

interface CreateRequestInfo {
    username: string,
    type: RepairType,
    description: string,
    selectedFloors: number[],
    aptNumber?: string,
    positionDetail?: string
}

// interface ReqListFilter {
//     technicianFullname: string,
//     creatorAccName: string,
//     floorNumber: number,
//     aptNumber: string,
//     type: RepairType
// }

export type RepairRequestStatus = "PENDING" | "ASSIGNED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"

export interface RequestInListDto {
    id: number,
    type: RepairType,
    creatorAccName: string,
    technicians: TechnicianDto[],
    currentStatus: RepairRequestStatus,
    floors: number[]
}

export interface RequestLogDto {
    id: number,
    oldStatus: RepairRequestStatus,
    newStatus: RepairRequestStatus,
    note: string,
    createdAt: string
}

export interface RequestDetailDto extends RequestInListDto {
    description: string,
    aptNumber: string,
    positionDetail: string,
    repairCost: number,
    logs: RequestLogDto[]
}

export interface TechnicianDto {
    id: number,
    // accountName: string,
    fullname: string,
    specialty: RepairType,
    phone: string
}

export interface RepairTypePieChartDto {
    name: RepairType,
    value: number
}

const API_CONSTANT = "/maintenance";

export const maintenanceService = {
    createRequest: (reqInfo: CreateRequestInfo): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/resident/new-request`, reqInfo),

    getRequestPage: (pageIndex: number, pageSize: number): Promise<Page<RequestInListDto>> =>
        apiClient.get(`${API_CONSTANT}/request-page`, { params: { pageIndex, pageSize } }),

    getRequestPageOfResident: (username: string, pageIndex: number, pageSize: number): Promise<Page<RequestInListDto>> =>
        apiClient.get(`${API_CONSTANT}/requests`, { params: { username, pageIndex, pageSize } }),

    getRequestPageByTechnician: (pageIndex: number, pageSize: number, technicianUsername: string): Promise<Page<RequestInListDto>> =>
        apiClient.get(`${API_CONSTANT}/request-page-by-technician`, { params: { pageIndex, pageSize, technicianUsername } }),

    fetchRequestDetail: (id: number): Promise<RequestDetailDto> =>
        apiClient.get(`${API_CONSTANT}/requests/${id}`),

    getTechnicians: (): Promise<TechnicianDto[]> =>
        apiClient.get(`${API_CONSTANT}/technicians`),

    getRequestCountGroupByType: (): Promise<RepairTypePieChartDto[]> =>
        apiClient.get(`${API_CONSTANT}/requests/count-per-type`),

    addTechnicianIntoRequest: (requestId: number, technicianId: number): Promise<ResBody<TechnicianDto[]>> =>
        apiClient.post(`${API_CONSTANT}/requests/${requestId}/technicians`, { technicianId }),

    removeTechnicianFromRequest: (requestId: number, technicianId: number): Promise<ResBody<TechnicianDto[]>> =>
        apiClient.delete(`${API_CONSTANT}/requests/${requestId}/technicians/${technicianId}`),
}
