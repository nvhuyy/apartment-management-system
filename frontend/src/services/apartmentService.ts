import apiClient from "@/lib/apiClient";
import type { ResBody } from "@/types/api";

export type ApartmentStatus = "VACANT" | "RENTED" | "SOLD" | "MAINTENANCE";

export interface Resident {
    id: number;
    fullname: string;
    phone: string;
    aptNumber: string;
}

export interface Apartment {
    number: string;
    floor: number;
    status: ApartmentStatus;
    area: number;
    residents: Resident[];
}

export interface ApartmentInGrid {
    number: string;
    status: ApartmentStatus;
    residentCount: number;
}

export interface GroupByFloor {
    floor: number;
    apartments: ApartmentInGrid[];
}

const API_CONSTANT = "/apartments";

export const apartmentService = {

    getGroupsByFloor: (): Promise<GroupByFloor[]> =>
        apiClient.get(`${API_CONSTANT}/groups-by-floor`),

    getAptDetail: (number: string): Promise<Apartment> =>
        apiClient.get(`${API_CONSTANT}/apt-details`, { params: { number } }),

    removeResidentFromApt: (number: string, resident_id: number): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/remove-resident-from-apt`, { number, resident_id }),

    addResidentIntoApt: (data: { aptNumber: string, residentId: number }): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/${data.aptNumber}/residents`, { residentId: data.residentId }),

    getAllAptNumber: (): Promise<string[]> =>
        apiClient.get(`${API_CONSTANT}/all-apt-number`),

    editAptInfo: (data: { 
        number: string, 
        editFloor: number | undefined, 
        editArea: number | undefined, 
        editStatus: string
    }): Promise<ResBody<null>> =>
        apiClient.patch(
            `${API_CONSTANT}/${data.number}`,
            { editFloor: data.editFloor, editArea: data.editArea, editStatus: data.editStatus }
        ),

    // deleteApt: (aptNumber: string): Promise<ResBody<null>> =>
    //     apiClient.delete(`${API_CONSTANT}/${aptNumber}`),
}
