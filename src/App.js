// src/App.js
import React, { useState } from "react";
import GoogleLoginButton from "./components/GoogleLoginButton";

function App() {
  const [user, setUser] = useState(null);

  return (
      <div style={{ textAlign: "center", marginTop: 40, fontFamily: "Arial" }}>
        <h1>Вхід через Google</h1>
        <GoogleLoginButton onUser={(profile) => setUser(profile)} />

        {user && (
            <div style={{ marginTop: 20 }}>
              {user.picture && (
                  <img
                      src={user.picture}
                      alt="avatar"
                      width="120"
                      style={{ borderRadius: 8 }}
                  />
              )}
              <div style={{ fontWeight: 600, marginTop: 8 }}>{user.name}</div>
              <div>{user.email}</div>
            </div>
        )}
      </div>
  );
}

export default App;
