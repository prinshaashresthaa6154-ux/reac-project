import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getUserById, updateUser } from "../../services/backend/userData";
import { sha256 } from "../../utils/encryption";
import { toast } from "react-toastify";

const ProfileSecurity = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (id) {
      getUserById(id).then((res) => setUser(res));
    }
  }, [id]);

  const handleChangePassword = async () => {
    const oldHash = await sha256(oldPassword);
    if (oldHash !== user.password) {
      toast.error("Old password is incorrect!", { position: "bottom-right" });
      return;
    }

    if (!newPassword.trim()) {
      toast.error("New password cannot be empty!", {
        position: "bottom-right",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match!", { position: "bottom-right" });
      return;
    }

    const newHash = await sha256(newPassword);

    try {
      const updatedUser = { ...user, password: newHash };
      const response = await updateUser(id, updatedUser);
      setUser(response);

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");

      toast.success("Password updated successfully!", {
        position: "bottom-right",
      });
    } catch (error) {
      toast.error("Failed to update password!", { position: "bottom-right" });
    }
  };

  return (
    <div className="profile-security-section">
      <h2>Security - Change Password</h2>
      <div className="password-change-field">
        <div className="change-field">
          <label>Old Password</label>
          <input
            type="password"
            placeholder="Enter your old password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>
        <div className="change-field">
          <label>New Password</label>
          <input
            type="password"
            placeholder="Enter your new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div className="change-field">
          <label>Confirm New Password</label>
          <input
            type="password"
            placeholder="Confirm your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <div className="change-field">
          <button onClick={handleChangePassword}>Change Password</button>
        </div>
      </div>
    </div>
  );
};

export default ProfileSecurity;
