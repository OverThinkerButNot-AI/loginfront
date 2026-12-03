import { useState, useEffect } from "react";
import api from "../api";

function Profile({ user, onLogout }) {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/profile");

                setProfile(response.data.user);
                    console.log(response.data.user);
                    
            } catch (error) {
                console.log(error);

                if (error.response?.status === 401) {
                    onLogout();
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) {
        return <h2>Loading profile...</h2>;
    }

    return (
        <div className="profile-container">

            <p>Email: {profile?.email || user?.email}</p>
            <h1>Welcome {profile?.name || user?.name}</h1>
            <p>Email: {profile?.id || user?.id}</p>
            <p>Email: {profile?.createdAt || user?.createdAt}</p>

            <button onClick={onLogout}>
                Logout
            </button>
        </div>
    );
}

export default Profile;