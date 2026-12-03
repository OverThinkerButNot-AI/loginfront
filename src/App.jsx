import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import "./App.css";

function App() {
    const [user, setUser] = useState(null);
    const [showRegister, setShowRegister] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <div>
            {user ? (
                <Profile
                    user={user}
                    onLogout={handleLogout}
                />
            ) : showRegister ? (
                <>
                    <Register />

                    <button onClick={() => setShowRegister(false)}>
                        Go to Login
                    </button>
                </>
            ) : (
                <>
                    <Login onLogin={setUser} />

                    <button onClick={() => setShowRegister(true)}>
                        Create Account
                    </button>
                </>
            )}
        </div>
    );
}

export default App;