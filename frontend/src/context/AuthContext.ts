// Define contract/khung context
import { createContext } from "react";
import type { ContextUser } from "@/types/context";

type AuthContextType = {
    currentUser: ContextUser | null;
    contextLogin: (user: ContextUser, token: string) => void;
    contextLogout: () => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
