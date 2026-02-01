import cloudinary from "cloudinary";

cloudinary.v2.config({
  cloud_name: "demo",
  api_key: "demo",
  api_secret: "demo",
});

export default cloudinary;
