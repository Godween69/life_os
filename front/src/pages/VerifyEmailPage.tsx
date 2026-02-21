import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../components/auth/api/Api";

export const VerifyEmailPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) return;

    const verify = async () => {
      try {
        await api.get(`/auth/verify/${token}`);
      } finally {
        navigate("/auth", { replace: true });
      }
    };

    verify();
  }, [token, navigate]);

  return <div>Подтверждение email...</div>;
};
