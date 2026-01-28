// App.tsx
import type {JSX} from "react";
import {Suspense, lazy} from "react";
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import {AuthProvider, useAuth} from "./context/AuthContext";
import AuthLayout from "./layout/AuthLayout";
import Login from "./pages/auth/Login.tsx";
import Register from "./pages/auth/Register.tsx";

// Lazy load
const Dashboard = lazy(() => import("./pages/Dashboard"));

const Skeleton = () => (
    <div className="flex items-center justify-center h-screen w-full bg-gray-300 animate-pulse"/>
);

const ProtectedRoute = ({children}: { children: JSX.Element }) => {
    const {user, isLoading} = useAuth();
    if (isLoading) return <Skeleton/>;
    if (!user) return <Navigate to="/login" replace/>;
    return children;
};

const App = () => (
    <AuthProvider>
        <BrowserRouter>
            <Routes>
                <Route element={<AuthLayout/>}>
                    <Route path="/login" element={<Login/>}/>
                    <Route path="/register" element={<Register/>}/>
                </Route>

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Suspense fallback={<Skeleton/>}>
                                <Dashboard/>
                            </Suspense>
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/login" replace/>}/>
            </Routes>
        </BrowserRouter>
    </AuthProvider>
);

export default App;
