// @ts-nocheck
// Page de callback OAuth — Google / Facebook
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import { Box, Typography, CircularProgress, Stack } from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";

export default function AuthCallback() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { provider } = useParams();
  const [error, setError] = useState("");

  useEffect(() => {
    // قرأ الـ role من الـ cookie
    const getCookie = (name) => {
      const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
      return match ? match[2] : null;
    };
    const pendingRole = getCookie("pending_social_role") || "acheteur";
    document.cookie = "pending_social_role=;path=/;max-age=0"; // امسح الـ cookie

    fetch(`${import.meta.env.VITE_API_URL}/auth/${provider}/callback${location.search}`)
      .then(r => r.json())
      .then(async data => {
        if (data.error) { setError(data.error.message); return; }

        if (pendingRole === "vendeur_pending") {
          await fetch(`${import.meta.env.VITE_API_URL}/users/${data.user.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${import.meta.env.VITE_STRAPI_TOKEN}` },
            body: JSON.stringify({ vendeurStatus: "approved" }),
          });
          localStorage.setItem("token", data.jwt);
          localStorage.setItem("user", JSON.stringify({ ...data.user, role: "vendeur" }));
          navigate("/vendeur");
        } else {
          localStorage.setItem("token", data.jwt);
          localStorage.setItem("user", JSON.stringify({ ...data.user, role: "acheteur" }));
          navigate("/");
        }
      })
      .catch(() => setError("Erreur de connexion"));
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(145deg, #0d0d0d, #1a0000)" }}>
      <Stack alignItems="center" spacing={3}>
        <Box sx={{ width: 64, height: 64, borderRadius: "50%", bgcolor: "#E63946",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 0 40px rgba(230,57,70,0.5)" }}>
          <DirectionsCarIcon sx={{ fontSize: 32, color: "#fff" }} />
        </Box>
        {error
          ? <Typography sx={{ color: "#ef4444", fontWeight: 700 }}>{error}</Typography>
          : <>
              <CircularProgress sx={{ color: "#E63946" }} />
              <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: 14 }}>Connexion en cours...</Typography>
            </>
        }
      </Stack>
    </Box>
  );
}
