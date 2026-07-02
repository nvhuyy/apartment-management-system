import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { routes } from './routes';
import Footer from './components/layouts/Footer';
import Header from './components/layouts/Header';
import { Toaster } from "@/components/ui/sonner"

export default function App() {
    return (
        <BrowserRouter>
            <div className="flex flex-col min-h-screen">
                <Header />

                <main className="flex-1">
                    <Routes>
                        {routes.map((route, index) => {
                            return (
                                <Route key={index}
                                    path={route.path}
                                    element={<route.component />}
                                />
                            );
                        })}
                    </Routes>
                    <Toaster richColors closeButton position="top-right" />
                </main>

                <Footer />
            </div>
        </BrowserRouter>
    )
}
