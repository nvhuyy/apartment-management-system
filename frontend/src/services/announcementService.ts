import apiClient from "@/lib/apiClient";
import type { ResBody } from "@/types/api";
import type { Page } from "@/types/Page";

export interface Announcement {
    id: number,
    title: string,
    content: string,
    publishedAt: string
}

const API_CONSTANT = "/announcements";

export const announcementService = {

    getAnnouncementPage: (pageIndex: number, pageSize: number): Promise<Page<Announcement>> =>
        apiClient.get(`${API_CONSTANT}`, { params: { pageIndex, pageSize } }),

    
    createAnnouncement: (data: {
        title: string,
        content: string,
        imgs: File[]
    }): Promise<ResBody<null>> => {

        const formData = new FormData()
        formData.append("title", data.title)
        formData.append("content", data.content)
        data.imgs.forEach(img => formData.append("images", img))
        console.log("SERVICE: createAnnouncement(): right before apiClient.post()")
        return apiClient.post(`${API_CONSTANT}`,
            formData,
            // {
            //     headers: {
            //         "Content-Type": "multipart/form-data"
            //     }
            // }
        )
    },


    deleteAnnouncement: (aid: number): Promise<ResBody<null>> =>
        apiClient.delete(`${API_CONSTANT}/${aid}`)
}
