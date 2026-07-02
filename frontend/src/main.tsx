import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthProvider.tsx'
import { FloorNumbersProvider } from './context/FloorNumbersProvider.tsx'
import { AptNumbersProvider } from './context/AptNumbersProvider.tsx'

const queryClient = new QueryClient();  // ứng với 1 cache instance, thg 1 app chỉ dùng 1 query client

createRoot(document.getElementById('root')!).render(
    <StrictMode> {/* chỉ ở dev mode chạy code 2 lần */}
        <AuthProvider>
            <QueryClientProvider client={queryClient}>
                <FloorNumbersProvider>
                    <AptNumbersProvider>
                        <App />
                        {import.meta.env.DEV && (
                            <ReactQueryDevtools initialIsOpen={false} />
                        )}
                    </AptNumbersProvider>
                </FloorNumbersProvider>
            </QueryClientProvider>
        </AuthProvider>
    </StrictMode>
)
