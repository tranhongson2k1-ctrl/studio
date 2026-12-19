import type { Metadata } from "next";
import { RegistrationWizard } from "@/components/registration-wizard";
import "./darkroom.css";

export const metadata: Metadata = {
  title: "Decaz Agency OS — Khởi tạo Website & Hệ điều hành Studio",
  description: "Đăng ký website thương hiệu, trang quản trị CMS và hệ thống chọn ảnh trực tuyến dành riêng cho studio ảnh.",
};

export default function StudioRegistrationLandingPage() {
  return <RegistrationWizard />;
}
