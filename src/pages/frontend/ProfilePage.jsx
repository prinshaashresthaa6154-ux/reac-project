import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { getUserById, updateUser } from "../../services/backend/userData";
import { AuthContext } from "../../provider/frontend/AuthProvider";
import { toast } from "react-toastify";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { setIsLogin } = useContext(AuthContext);
  const { id } = useParams();

  const [data, setData] = useState({
    name: "",
    email: "",
    address: "",
    number: "",
    profilePicture: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  useEffect(() => {
    if (id) {
      getUserById(id).then((response) => {
        setData({
          ...data,
          name: response.name,
          email: response.email,
          address: response.address,
          number: response.number,
          role: response.role,
          password: response.password,
          profilePicture: response.profilePicture,
        });
      });
    }
  }, []);

  const handleSubmit = () => {
    let hasError = false;
    let validateError = {
      name: "",
      email: "",
      address: "",
      number: "",
    };

    if (data.name.trim() === "") {
      validateError.name = toast.error("Name is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.email.trim() === "") {
      validateError.email = toast.error("Email is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.address.trim() === "") {
      validateError.address = toast.error("User Address is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }
    if (data.number.trim() === "") {
      validateError.number = toast.error("Contact Number is Required!", {
        position: "bottom-right",
      });
      hasError = true;
    }

    if (!hasError) {
      if (id) {
        updateUser(id, data)
          .then((response) => {
            toast.success("Profile Updated Sucessfully", {
              position: "bottom-right",
            });
            navigate(`/profile/${id}`);
          })
          .catch((error) => {
            console.log(error);
          });
      }
    } else {
      console.log("Error submitting the form");
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64Image = reader.result;
        const updatedUser = { ...data, profilePicture: base64Image };

        await updateUser(id, updatedUser);
        setData(updatedUser);
      };
      reader.readAsDataURL(file);
      toast.success("Profile Image Updated", { position: "bottom-right" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("AUTH_TOKEN");
    localStorage.removeItem("USER_EMAIL");
    localStorage.removeItem("USER_ROLE");
    localStorage.removeItem("USER_ID");
    localStorage.removeItem("USER_IMAGE");
    setIsLogin(false);
    navigate("/login");
    toast.success("Loggout Out Sucessfully", { position: "bottom-right" });
  };
  return (
    <div className="profile-page-section">
      <h2 className="profile-title">Profile Page</h2>
      <div className="profile-context">
        <div className="profile-form">
          <div className="profile-fields">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handleChange}
            />
          </div>

          <div className="profile-fields">
            <label>Email</label>
            <input
              type="text"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>

          <div className="profile-fields ">
            <label>Phone Number</label>
            <input
              type="text"
              name="number"
              value={data.number}
              onChange={handleChange}
            />
          </div>

          <div className="profile-fields">
            <label>Home Address</label>
            <input
              type="text"
              name="address"
              value={data.address}
              onChange={handleChange}
            />
          </div>

          <div className="profile-fields">
            <button onClick={handleSubmit}>Update Profile</button>
          </div>
        </div>

        <div className="profile-image">
          <img
            src={data.profilePicture || "default.jpg"}
            alt="Profile"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "50%",
            }}
          />
          <div className="file-upload">
            <input
              type="file"
              id="profileUpload"
              accept="image/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <label htmlFor="profileUpload" className="upload-btn">
              Upload Profile Picture
            </label>
          </div>

          <div onClick={handleLogout} className="logout-btn">
            <span>LOGOUT</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
