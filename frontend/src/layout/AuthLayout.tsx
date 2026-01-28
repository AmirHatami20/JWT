import {Outlet} from "react-router-dom";

export default function AuthLayout() {
    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center">
            <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
                <Outlet/>
            </div>
        </div>
    );
}
