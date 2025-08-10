import React from "react";
import { GoogleOAuthProvider, GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from 'jwt-decode';

const GoogleLoginButton = ({ onUser }) => {
    const handleSuccess = (credentialResponse) => {
        try {
            const decoded = jwtDecode(credentialResponse.credential);
            const profile = {
                id: decoded.sub,
                name: decoded.name,
                email: decoded.email,
                picture: decoded.picture || null,
            };
            if (onUser) onUser(profile);
            console.log("Google profile:", profile);
        } catch (err) {
            console.error("Decode error:", err);
        }
    };

    const handleError = () => {
        console.log("Login Failed");
    };

    return (
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID}>
            <GoogleLogin onSuccess={handleSuccess} onError={handleError} />
        </GoogleOAuthProvider>
    );
};

export default GoogleLoginButton;
