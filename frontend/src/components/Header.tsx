import { useAuth } from "../context/AuthContext";

const Header = () => {
    const { user, logout } = useAuth();

    return (
        <header className="flex justify-between items-center p-4 bg-gray-200">
            <h1 className="text-xl font-bold">My App</h1>
            {user && (
                <div className="flex items-center gap-4">
                    <span>Hello, {user.name}</span>
                    <button
                        className="px-3 py-1 bg-red-500 text-white rounded"
                        onClick={logout}
                    >
                        Logout
                    </button>
                </div>
            )}
        </header>
    );
};

export default Header;
