import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Khởi tạo Decaz Agency OS",
  description: "Đăng ký Decaz Agency OS — decaz-agency-os: Website, quản lý ảnh, chọn ảnh online và Cloud Storage dành riêng cho studio ảnh.",
  openGraph: {
    title: "Khởi tạo Decaz Agency OS",
    description: "Đăng ký Decaz Agency OS — decaz-agency-os: Website, quản lý ảnh, chọn ảnh online và Cloud Storage dành riêng cho studio ảnh.",
    images: ["/brand/tlora-logo.png"],
  },
};
export default function RegistrationPage() { redirect("/dang-ky-studio"); }
