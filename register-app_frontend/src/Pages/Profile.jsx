import { useState } from "react";
import axios from "axios";

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  if (!user)
    return <h2 className="text-center mt-20">Login required</h2>;

  const handleUpload = async () => {
    if (!image) return alert("Choose an image first");

    const formData = new FormData();
    formData.append("image", image);

    const token = localStorage.getItem("token");

    try {
     const res= await axios.post(
        "http://127.0.0.1:8000/api/profile/image",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("Image uploaded successfully ✅");
          localStorage.setItem("user", JSON.stringify(res.data.user));

      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Upload failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600">

      <div className="bg-white shadow-xl p-8 rounded-2xl w-full max-w-md text-center">

        <h2 className="text-2xl font-bold mb-6">Profile</h2>

        {/* 🖼️ Profile Image */}
        <img
          src={
            preview ||
            (user.image
              ? `http://127.0.0.1:8000/storage/${user.image}`
              : "https://placehold.co/")
          }
          alt="Profile"
          className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-500 mb-4"
        />

        {/* Upload Input */}
        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files[0];
            setImage(file);
            setPreview(URL.createObjectURL(file));
          }}
          className="mb-4"
        />

        <button
          onClick={handleUpload}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Upload Image
        </button>

        {/* User Info */}
        <div className="mt-6 text-left space-y-2">
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Gender:</b> {user.gender}</p>
        </div>

      </div>

    </div>
  );
}