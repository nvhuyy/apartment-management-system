import apiClient from "@/lib/apiClient";
import type { Resident } from "./apartmentService";
import type { ResBody } from "@/types/api";
import type { Page } from "@/types/Page";

export interface DocumentDto {
    id: number,
    fileName: string,
    uploadedAt: string,
    type: "CCCD" | "TEMP_RESIDENCE",
    verified: boolean
}

const API_CONSTANT = "/residents";

export const residentService = {

    getAllResident: (): Promise<Resident[]> =>
        apiClient.get(`${API_CONSTANT}`),

    getResidentPage: (page: number, size: number, filterFullname: string, sortField: string, sortOrder: string): Promise<Page<Resident>> =>
        apiClient.get(`${API_CONSTANT}/resident-page`, { params: { page, size, filterFullname, sortField, sortOrder } }),

    deleteResident: (residentId: number): Promise<ResBody<null>> =>
        apiClient.delete(`${API_CONSTANT}/${residentId}`),

    sendEditResident: (residentId: number, editedFullname: string, editedPhone: string, editedAptNumber: string | undefined): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/edit-resident`, { residentId, editedFullname, editedPhone, editedAptNumber }),

    sendCreateResident: (fullname: string, phone: string, aptNumber: string): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/create`, { fullname, phone, aptNumber }),

    uploadDoc: (formData: FormData): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/documents/upload`, formData),
    // TODO: sửa lại cho chuẩn RESTFUL
    getDocs: (residentId: number): Promise<DocumentDto[]> =>
        apiClient.get(`${API_CONSTANT}/documents/list`, { params: { residentId } }),

    viewDoc: (docId: number): Promise<Blob> =>
        apiClient.get(`${API_CONSTANT}/documents/view/${docId}`, { responseType: "blob" })
}
