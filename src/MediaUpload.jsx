import { useState } from "react";

export default function MediaUpload() {
  const [files, setFiles] = useState([]);

  const openWidget = () => {
    window.cloudinary.openUploadWidget(
      {
        cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
        uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
        resourceType: "auto", // images and videos
        multiple: true,
      },
      (error, result) => {
        if (error) return console.error(error);
        if (result.event === "success") {
          setFiles((prev) => [...prev, result.info]);
        }
      }
    );
  };

  return (
    <div>
      <button onClick={openWidget}>Upload media</button>
      {files.map((f) =>
        f.resource_type === "video" ? (
          <video key={f.public_id} src={f.secure_url} controls width="300" />
        ) : (
          <img key={f.public_id} src={f.secure_url} alt="" width="300" />
        )
      )}
    </div>
  );
}