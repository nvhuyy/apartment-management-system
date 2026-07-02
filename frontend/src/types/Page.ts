export interface Page<T> {
    content: T[];          // Danh sách dữ liệu thực tế (Resident[])
    totalPages: number;    // Tổng số trang
    totalElements: number; // Tổng số bản ghi trên hệ thống
    size: number;          // Số lượng phần tử trên 1 trang
    number: number;        // Trang hiện tại (0-indexed)
    first: boolean;
    last: boolean;
    empty: boolean;
}
