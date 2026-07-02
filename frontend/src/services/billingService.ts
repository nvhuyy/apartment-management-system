import apiClient from "@/lib/apiClient";
import type { ResBody } from "@/types/api";
import type { Page } from "@/types/Page";

export interface FeeExcelDto {
    feeType: string,
    fileKey: string
}

export interface BillingPeriodDto {
    id: number,
    title: string,
    invoiceCount: number,
    deadline: string,
    createdAt: string,
    notifyCount: number
    feeExcels: FeeExcelDto[]
}

export type CalculationMethod = "LINEAR" | "TIERED"

export interface FeeType {
    id: number,
    calcMethod: CalculationMethod,
    code: string,
    displayName: string,  // TODO: typeName cho nhanh
    unitName: string,
    // unitPrice: string,
    updatedAt: string
}

export interface TariffTier {
    id: number,
    type: "WATER" | "ELECTRICITY",
    step: number,
    fromValue: number,
    toValue: number,
    price: number,
    effectiveFrom: string,
    effectiveTo: string
}

export type MeterType = "WATER" | "ELECTRICITY"

export type PayMethod = "CASH" | "BANKING"

export interface TransactionDto {
    id: number,
    invoiceId: number,
    method: PayMethod,
    moneyAmount: number,
    note: string,
    // senderName: string,
    // senderContent: string,
    // transactionCode: string,
    paidAt: string
}

export interface InvoiceItemDto {
    typeName: string,
    typeUnitName: string,
    quantity: number,
    moneyAmount: number
}

export type InvoiceStatus = "PAID" | "UNPAID"

export interface InvoiceDto {
    id: number,
    aptNumber: string,
    periodTitle: string,
    status: InvoiceStatus,
    qrLink: string,
    totalFee: number,
    note: string
}

export interface InvoiceDetail {
    paidAt: string,
    items: InvoiceItemDto[]
}

export interface InvoiceStatusPieChartDto {
    name: InvoiceStatus,
    value: number
}

const API_CONSTANT = "/billing";

export const billingService = {
    fetchInvoicePage: (pageIndex: number, pageSize: number): Promise<Page<InvoiceDto>> =>
        apiClient.get(`${API_CONSTANT}/invoice-page`, { params: { pageIndex, pageSize } }),

    fetchInvoicePageOfApt: (username: string, pageIndex: number, pageSize: number): Promise<Page<InvoiceDto>> =>
        apiClient.get(`${API_CONSTANT}/invoices`, { params: {username, pageIndex, pageSize } }),

    fetchPeriods: (): Promise<BillingPeriodDto[]> =>
        apiClient.get(`${API_CONSTANT}/billing-periods`),

    fetchFeeTypes: (): Promise<FeeType[]> =>
        apiClient.get(`${API_CONSTANT}/fee-types`),

    exportMetersTemplate: (type: MeterType): Promise<Blob> =>
        apiClient.get(`${API_CONSTANT}/meters/template`, { params: { type }, responseType: "blob" }),

    createNewPeriod: (data: {
        title: string
        deadline: string
        // feeTypes: string[]
        // electricExcel?: File | null // | undefined
        files: File[]
    }): Promise<ResBody<null>> => {
        const formData = new FormData()
        formData.append("title", data.title)
        formData.append("deadline", data.deadline)
        // data.feeTypes.forEach(type => {
        //     formData.append("feeTypes", type)
        // })
        data.files.forEach(file => {
            formData.append("files", file)
        })
        // if (data.waterExcel) {
        //     formData.append("waterExcel", data.waterExcel)
        // }
        return apiClient.post(
            `${API_CONSTANT}/billing-periods`,
            formData,
            // {
            //     headers: {
            //         "Content-Type": "multipart/form-data"
            //     }
            // }
        )
    },

    fetchFeeExcel: (pid: number, fileKey: string): Promise<FeeExcelDto[]> =>
        apiClient.get(`${API_CONSTANT}/billing-periods/${pid}/excels/${fileKey}`),

    generateInvoices: (periodId: number): Promise<ResBody<null>> =>
        apiClient.post(`${API_CONSTANT}/billing-periods/${periodId}/generate-invoices`),

    editPeriod: (data: {
        id: number,
        title?: string,
        deadline?: string
    }): Promise<ResBody<null>> =>
        apiClient.patch(`${API_CONSTANT}/billing-periods/${data.id}`, { title: data.title, deadline: data.deadline }),

    deletePeriod: (pid: number): Promise<ResBody<null>> =>
        apiClient.delete(`${API_CONSTANT}/billing-periods/${pid}`),

    fetchTransactionPage: (pageIndex: number, pageSize: number): Promise<Page<TransactionDto>> =>
        apiClient.get(`${API_CONSTANT}/transaction-page`, { params: { pageIndex, pageSize } }),

    fetchInvoiceDetail: (id: number): Promise<InvoiceDetail> =>
        apiClient.get(`${API_CONSTANT}/invoices/${id}`),

    getInvoiceCountGroupByStatus: (periodTitle: string): Promise<InvoiceStatusPieChartDto[]> =>
        apiClient.get(`${API_CONSTANT}/invoices/count-per-status`, { params: { periodTitle } }),

    payOffline: (invoiceId: number): Promise<ResBody<null>> =>
        apiClient.patch(`${API_CONSTANT}/transactions/cash/${invoiceId}`),
}
