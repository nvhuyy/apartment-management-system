import type { Role } from "@/services/authService";

// CurrentUser
export type ContextUser = {  
    username: string;
    role: Role;   // nếu khai báo type là string thì dễ bị ko khớp với map
    avatar: string,
    // accessToken: string
};