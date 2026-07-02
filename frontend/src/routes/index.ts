import ApartmentsPage from "@/pages/apartments";
import Home from "@/pages/Home";
import ResidentsPage from "@/pages/residents";
import ResidentMaintenancePage from "@/pages/maintenance/resident"
import ManagerMaintenancePage from "@/pages/maintenance/manager";
import TechnicianMaintenancePage from "@/pages/maintenance/technician";
import AccountsPage from "@/pages/accounts";
import ManagerBillingPage from "@/pages/billing/manager";
import ResidentBillingPage from "@/pages/billing/resident";
import AnnouncementsPage from "@/pages/announcements";

interface RouteConfig {
    name: string;
    path: string;
    component: React.ComponentType;
    // layout?: React.ComponentType | null;
    roles?: ("MANAGER" | "ACCOUNTANT" | "RESIDENT" | "TECHNICIAN")[]; // cái roles này chỉ để ẩn hiện trên sheet menu, chưa chặn truy cập url với các role ko khớp
}

// Danh sách các route không cần đăng nhập
// const publicRoutes: RouteConfig[] = [
//     { name: "Trang chủ", path: '/', component: Home },
// ];

const routes: RouteConfig[] = [
    { name: "Trang chủ", path: '/', component: Home },
    { name: "Căn hộ", path: '/apartments', component: ApartmentsPage, roles: ["MANAGER"] },
    { name: "Cư dân", path: "/residents", component: ResidentsPage, roles: ["MANAGER"] },
    { name: "Bảo trì", path: "/resident_maintenance", component: ResidentMaintenancePage, roles: ["RESIDENT"]},
    { name: "Bảo trì", path: "/manager_maintenance", component: ManagerMaintenancePage, roles: ["MANAGER"]},
    { name: "Bảo trì", path: "/technician_maintenance", component: TechnicianMaintenancePage, roles: ["TECHNICIAN"]},
    { name: "Thu phí", path: "/manager_billing", component: ManagerBillingPage, roles: ["ACCOUNTANT"]},
    { name: "Hóa đơn", path: "/resident_billing", component: ResidentBillingPage, roles: ["RESIDENT"]},
    { name: "Thông báo", path: "/announcement", component: AnnouncementsPage, roles: ["MANAGER"]},
    { name: "Người dùng", path: "/accounts", component: AccountsPage, roles: ["MANAGER"]},
];

export { routes };
