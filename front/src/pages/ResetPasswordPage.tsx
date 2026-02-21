import { useParams, useNavigate } from "react-router-dom";
import { ResetPasswordForm } from "../components/auth/ResetPasswordForm";

export const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  if (!token) return null;

  return (
    <div className="auth-container">
      <ResetPasswordForm
        token={token}
        onResetSuccess={() => navigate("/auth")}
      />
    </div>
  );
};
