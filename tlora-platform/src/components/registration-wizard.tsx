"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Cloud,
  FileText,
  Film,
  Globe,
  Key,
  Layers,
  Loader2,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
  Eye,
  EyeOff,
} from "lucide-react";

const plans = [
  {
    id: "basic",
    name: "BASIC",
    price: 2000,
    text: "Dành cho Studio mới bắt đầu",
    features: [
      "RAW Selector lọc ảnh nhanh",
      "Website Portfolio thương hiệu",
      "Cổng chọn ảnh online cho khách",
      "Kết nối Google Drive cá nhân",
      "Subdomain miễn phí (.tlgroup.site)",
    ],
  },
  {
    id: "medium",
    name: "MEDIUM",
    price: 3000,
    text: "Phổ biến nhất cho Studio vận hành",
    hot: true,
    features: [
      "Tất cả tính năng gói Basic",
      "Tặng 2TB Cloud Storage tốc độ cao",
      "Kết nối tên miền riêng (Custom Domain)",
      "Tuỳ chỉnh logo & bảng màu thương hiệu",
      "Hỗ trợ cài đặt & bàn giao nhanh",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: 4000,
    text: "Giải pháp toàn diện cho Studio lớn",
    features: [
      "Tất cả tính năng gói Medium",
      "Thiết kế giao diện theo nhận diện riêng",
      "Landing Page chiến dịch chuyên biệt",
      "Thiệp cưới online cao cấp",
      "Hỗ trợ mua & cấu hình tên miền",
      "Triển khai 1:1 cùng đội kỹ thuật",
    ],
  },
] as const;

type Plan = (typeof plans)[number]["id"];
type Availability = {
  emailTaken: boolean;
  usernameTaken: boolean;
  phoneTaken: boolean;
  domainTaken: boolean;
};

async function getAvailability(
  email: string,
  username: string,
  phone: string,
  domain: string,
): Promise<Availability> {
  const r = await fetch(
    `/api/registration/availability?email=${encodeURIComponent(email)}&username=${encodeURIComponent(username)}&phone=${encodeURIComponent(phone)}&domain=${encodeURIComponent(domain)}`,
  );
  if (!r.ok) throw new Error("Không thể kiểm tra thông tin đăng ký.");
  return r.json();
}

const features = [
  {
    icon: Camera,
    label: "RAW Selector",
    desc: "Tự động phân loại RAW và JPG, cho phép khách chọn ảnh trực tiếp trên portal mà không cần gửi file nặng.",
  },
  {
    icon: Cloud,
    label: "Drive Sync",
    desc: "Đồng bộ tự động với Google Drive theo đúng cấu trúc từng job. Không bao giờ nhầm thư mục khách hàng.",
  },
  {
    icon: Users,
    label: "Client Portal",
    desc: "Mỗi khách hàng có một liên kết album riêng tư để xem, chấm chọn và ghi chú chỉnh sửa ngay trên điện thoại.",
  },
  {
    icon: Globe,
    label: "Website Builder",
    desc: "Khởi tạo website studio chuẩn showroom với giao diện Wedding hoặc Concept, tối ưu SEO và hiển thị mobile.",
  },
  {
    icon: FileText,
    label: "CMS Tích Hợp",
    desc: "Chỉnh sửa nội dung trực tiếp, đăng bài viết, quản lý album và hình ảnh ngay trong trình quản trị hợp nhất.",
  },
  {
    icon: Key,
    label: "License Cloud",
    desc: "Cấp phát và quản lý bản quyền phần mềm tự động theo tài khoản studio, minh bạch và sẵn sàng mở rộng.",
  },
];

const workflow = [
  {
    n: "01",
    title: "Import ảnh từ thẻ nhớ",
    sub: "Kết nối thẻ SD hoặc thư mục, Decaz Agency OS tự nhận diện và sắp xếp toàn bộ ảnh vào job tương ứng.",
  },
  {
    n: "02",
    title: "Tách RAW / JPG tự động",
    sub: "Hệ thống phân loại thông minh: giữ RAW cho đội hậu kỳ và tạo JPG preview nhẹ cho khách xem ngay.",
  },
  {
    n: "03",
    title: "Upload & đồng bộ Drive",
    sub: "Ảnh được đồng bộ lên Google Drive theo cấu trúc chuẩn FILE GỐC / FILE CHỈNH SỬA — không thao tác tay.",
  },
  {
    n: "04",
    title: "Khách chọn ảnh trên Portal",
    sub: "Khách mở link riêng trên điện thoại hoặc máy tính, chọn ảnh yêu thích và ghi chú retouch cho từng tấm.",
  },
  {
    n: "05",
    title: "Retouch & xử lý hậu kỳ",
    sub: "Nhận danh sách mã ảnh khách đã chọn để lọc nhanh trong Lightroom / Photoshop, tiết kiệm hàng giờ mỗi job.",
  },
  {
    n: "06",
    title: "Bàn giao & hoàn tất",
    sub: "Tải ảnh hoàn thiện lên album, khách nhận thông báo và tải file chất lượng cao ngay trong quy trình khép kín.",
    accent: true,
  },
];

const faqs = [
  {
    q: "Sau khi thanh toán bao lâu thì website Studio hoạt động?",
    a: "Hệ thống tự động khởi tạo website, trang quản trị CMS, tài khoản và license trong vòng 10–30 giây ngay sau khi SePay xác nhận giao dịch.",
  },
  {
    q: "Drive Sync hỗ trợ Google Drive như thế nào?",
    a: "Decaz Agency OS kết nối trực tiếp với Google Drive của studio (hoặc gói 2TB Cloud Storage từ gói MEDIUM) để đồng bộ thư mục khách hàng tự động.",
  },
  {
    q: "Khách hàng có cần tạo tài khoản để xem và chọn ảnh không?",
    a: "Không. Khách hàng chỉ cần mở liên kết album riêng tư do studio gửi — xem mượt trực tiếp trên trình duyệt điện thoại và máy tính mà không cần cài app.",
  },
  {
    q: "Tôi có thể dùng tên miền riêng thay vì subdomain không?",
    a: "Có. Gói BASIC tặng miễn phí subdomain dạng ten-studio.tlgroup.site. Từ gói MEDIUM trở lên, bạn có thể gắn tên miền riêng và đội kỹ thuật hỗ trợ cấu hình.",
  },
  {
    q: "Dữ liệu ảnh gốc của studio có an toàn không?",
    a: "Ảnh gốc luôn nằm trên Google Drive / Cloud Storage thuộc quyền kiểm soát của studio. Hệ thống chỉ đồng bộ metadata và ảnh xem trước tối ưu tốc độ.",
  },
  {
    q: "Tôi có thể đổi giao diện hoặc nâng cấp gói sau này không?",
    a: "Hoàn toàn được. Bạn có thể tùy chỉnh logo, màu sắc, nội dung bất cứ lúc nào trong trang quản trị và nâng cấp gói khi studio mở rộng quy mô.",
  },
];

const studioLogos = [
  "Studio Ánh Sáng",
  "Moment Studio HN",
  "Golden Frame SG",
  "Pixel Stories",
  "Aurora Wedding",
  "Lens & Light",
  "Frame Perfect",
  "Mây Studio",
];

const money = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ";

export function RegistrationWizard() {
  const [plan, setPlan] = useState<Plan | null>(null);
  const [step, setStep] = useState(1);
  const [show, setShow] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [taken, setTaken] = useState({
    email: false,
    username: false,
    phone: false,
    domain: false,
  });
  const [availabilityError, setAvailabilityError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [submittingCheckout, setSubmittingCheckout] = useState(false);
  const [form, setForm] = useState({
    studio: "",
    representative: "",
    industry: "",
    email: "",
    phone: "",
    address: "",
    username: "",
    password: "",
    confirm: "",
    domain: "",
  });
  const [domFocused, setDomFocused] = useState(false);
  const [clickedSubmit, setClickedSubmit] = useState(false);
  const [checkingAvailability, setCheckingAvailability] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);
  const selected = plans.find((x) => x.id === plan);

  /* Domain logic */
  const slug =
    form.studio
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "ten-studio";
  const domain = plan === "basic" ? `${form.domain || slug}.tlgroup.site` : form.domain;
  const basicSubdomain = form.domain || slug;
  const isBasicDomainValid =
    plan !== "basic" || /^[a-z0-9](?:[a-z0-9-]{1,61}[a-z0-9])?$/.test(basicSubdomain);

  /* Availability check */
  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      if (!form.email && !form.username && !form.phone) return;
      try {
        const d = await getAvailability(
          form.email,
          form.username,
          form.phone,
          plan === "basic" ? domain : "",
        );
        if (!cancelled) {
          setTaken({
            email: d.emailTaken,
            username: d.usernameTaken,
            phone: d.phoneTaken,
            domain: d.domainTaken,
          });
        }
      } catch {
        // Final confirmation handles and displays verification failures.
      }
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [form.email, form.username, form.phone, domain, plan]);

  const update =
    (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      setAvailabilityError(null);
      setCheckoutError(null);
      setTaken({ email: false, username: false, phone: false, domain: false });
      if (key === "studio") {
        const newSlug = val
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");
        const oldSlug = form.studio
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "");

        setForm((prev) => ({
          ...prev,
          studio: val,
          domain: prev.domain === "" || prev.domain === oldSlug ? newSlug : prev.domain,
        }));
      } else {
        setForm((prev) => ({ ...prev, [key]: val }));
      }
    };

  async function handleConfirmStep1() {
    setClickedSubmit(true);
    setCheckingAvailability(true);
    setAvailabilityError(null);

    try {
      const d = await getAvailability(
        form.email,
        form.username,
        form.phone,
        plan === "basic" ? domain : "",
      );
      setTaken({
        email: d.emailTaken,
        username: d.usernameTaken,
        phone: d.phoneTaken,
        domain: d.domainTaken,
      });
      const isLengthValid = form.password.length >= 8;
      const isCaseValid = /[A-Z]/.test(form.password) && /[a-z]/.test(form.password);
      const isSpecialValid = /[!@#$%^&*(),.?":{}|<>]/.test(form.password);
      const isPasswordMatch = form.password === form.confirm;

      if (
        d.emailTaken ||
        d.usernameTaken ||
        d.phoneTaken ||
        d.domainTaken ||
        !isBasicDomainValid ||
        !isLengthValid ||
        !isCaseValid ||
        !isSpecialValid ||
        !isPasswordMatch
      ) {
        return;
      }
      setStep(2);
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      setAvailabilityError("Không thể xác minh thông tin lúc này. Vui lòng thử lại.");
    } finally {
      setCheckingAvailability(false);
    }
  }

  /* Checkout (SePay logic preserved) */
  async function checkout() {
    if (!selected || submittingCheckout) return;
    setSubmittingCheckout(true);
    setCheckoutError(null);
    try {
      sessionStorage.setItem(
        "tlora-registration-receipt",
        JSON.stringify({
          studio: form.studio,
          representative: form.representative,
          plan: selected.name,
          total: selected.price,
          industry: form.industry,
          domain,
          username: form.username,
          email: form.email,
          phone: form.phone,
          address: form.address,
        }),
      );
      const r = await fetch("/api/payments/sepay/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          studioName: form.studio,
          representativeName: form.representative,
          industry: form.industry,
          email: form.email,
          phone: form.phone,
          address: form.address,
          username: form.username,
          password: form.password,
          domain,
        }),
      });
      const p = await r.json();
      if (!r.ok) {
        setCheckoutError(p.error || "Không thể tạo phiên thanh toán SePay.");
        setSubmittingCheckout(false);
        return;
      }
      const f = document.createElement("form");
      f.method = "POST";
      f.action = p.checkoutUrl;
      Object.entries(p.fields).forEach(([k, v]) => {
        const i = document.createElement("input");
        i.type = "hidden";
        i.name = k;
        i.value = String(v);
        f.appendChild(i);
      });
      document.body.appendChild(f);
      f.submit();
    } catch {
      setCheckoutError("Kết nối tới cổng thanh toán thất bại. Vui lòng thử lại.");
      setSubmittingCheckout(false);
    }
  }

  function selectPlan(id: Plan) {
    setPlan(id);
    setStep(1);
    setCheckoutError(null);
    setTimeout(
      () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
      80,
    );
  }

  const passwordRules = [
    { label: "Tối thiểu 8 ký tự", met: form.password.length >= 8 },
    {
      label: "Có ít nhất 1 chữ hoa và 1 chữ thường",
      met: /[A-Z]/.test(form.password) && /[a-z]/.test(form.password),
    },
    {
      label: "Có ít nhất 1 ký tự đặc biệt (!@#$...)",
      met: /[!@#$%^&*(),.?":{}|<>]/.test(form.password),
    },
  ];

  const isStep1Disabled =
    checkingAvailability ||
    taken.email ||
    taken.username ||
    taken.phone ||
    taken.domain ||
    !isBasicDomainValid ||
    !form.studio ||
    !form.representative ||
    !form.industry ||
    !form.email ||
    !form.phone ||
    !form.address ||
    !form.username ||
    !form.password ||
    !form.confirm ||
    !domain;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#07080a] text-[#f8f5ee]">
      <style>{`
        @keyframes regMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes regShake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
        .reg-marquee { animation: regMarquee 32s linear infinite; width: max-content; }
        .reg-shake { animation: regShake .32s ease; }
      `}</style>

      {/* ── Sticky Landing Header ── */}
      <header className="sticky top-0 z-50 border-b border-[#2a2722] bg-[#07080a]/90 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/dang-ky-studio"
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d88e]"
          >
            <span className="grid size-9 place-items-center rounded-lg border border-[#d8b766]/40 bg-[#1c1813] text-[#d8b766]">
              <Layers size={18} aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-sm font-black tracking-tight text-[#f8f5ee]">
                DECAZ AGENCY
              </span>
              <span className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-[.14em] text-[#d8b766]">
                Studio OS
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 text-sm font-medium text-[#cbc0b0] md:flex" aria-label="Điều hướng trang đăng ký">
            {[
              ["#tinh-nang", "Tính năng"],
              ["#workflow", "Quy trình"],
              ["#bang-gia", "Bảng giá"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="rounded-md px-3 py-2 transition-colors hover:bg-white/[.05] hover:text-[#f3d88e]"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/dang-nhap"
              className="hidden min-h-10 items-center rounded-md border border-[#2a2722] px-3.5 text-xs font-semibold text-[#cbc0b0] transition hover:border-white/20 hover:text-[#f8f5ee] sm:inline-flex"
            >
              Đăng nhập
            </Link>
            <a
              href="#bang-gia"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-md bg-[#d8b766] px-4 text-xs font-bold text-[#07080a] transition hover:bg-[#f3d88e] active:scale-[.98] sm:text-sm"
            >
              Khởi tạo ngay <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="border-b border-[#2a2722] bg-[#07080a] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d8b766]/35 bg-[#1c1813] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-[#f3d88e]">
              <Sparkles size={13} aria-hidden="true" />
              Decaz Agency Studio OS
            </div>

            <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight text-[#f8f5ee] sm:text-5xl lg:text-[3.5rem]">
              Hệ điều hành dành riêng cho{" "}
              <span className="text-[#d8b766]">Studio ảnh</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 text-[#cbc0b0] sm:text-lg sm:leading-8">
              Website thương hiệu, cổng chọn ảnh online, đồng bộ Google Drive và trang quản trị CMS — khởi tạo tự động trong 1 phút, vận hành mượt trên cả máy tính lẫn điện thoại.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#bang-gia"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#d8b766] px-6 text-sm font-bold text-[#07080a] transition hover:bg-[#f3d88e] active:scale-[.98] sm:w-auto"
              >
                Chọn gói & khởi tạo <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a
                href="#tinh-nang"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border border-[#2a2722] bg-[#101115] px-6 text-sm font-bold text-[#f8f5ee] transition hover:border-[#d8b766]/50 hover:text-[#f3d88e] sm:w-auto"
              >
                Xem tính năng
              </a>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#2a2722] pt-6 sm:max-w-md">
              {[
                ["2,400+", "Studio tin dùng"],
                ["10–30s", "Kích hoạt tự động"],
                ["4.9 / 5", "Đánh giá vận hành"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-xl font-black tracking-tight text-[#f3d88e] sm:text-2xl">
                    {value}
                  </p>
                  <p className="mt-1 text-xs text-[#8c8174]">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Workbench Dashboard Preview */}
          <div className="rounded-2xl border border-[#2a2722] bg-[#101115] p-3 shadow-[0_32px_72px_rgba(0,0,0,.65)] sm:p-4">
            <div className="rounded-xl border border-white/[.07] bg-[#14110f] p-4 sm:p-5">
              {/* Window chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-[#2a2722] pb-3.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                  <span className="size-2.5 rounded-full bg-white/20" />
                </div>
                <span className="truncate font-mono text-[11px] text-[#8c8174]">
                  Decaz Agency OS · Workbench
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34d399]/30 bg-[#34d399]/10 px-2 py-0.5 text-[10px] font-bold text-[#34d399]">
                  <span className="size-1.5 rounded-full bg-[#34d399]" /> Live
                </span>
              </div>

              {/* Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {[
                  { value: "48", label: "Albums", accent: "text-[#f3d88e]" },
                  { value: "1.2 TB", label: "Cloud Drive", accent: "text-[#f8f5ee]" },
                  { value: "126", label: "Khách hàng", accent: "text-[#34d399]" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-[#2a2722] bg-[#101115] p-3 text-center"
                  >
                    <p className={`text-lg font-extrabold sm:text-xl ${metric.accent}`}>
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[.1em] text-[#8c8174]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Jobs */}
              <p className="mt-5 text-[11px] font-bold uppercase tracking-[.12em] text-[#8c8174]">
                Jobs gần đây
              </p>
              <div className="mt-2.5 space-y-2">
                {[
                  {
                    Icon: Camera,
                    name: "Wedding · Minh & Linh",
                    sub: "24 Jun · 1,240 ảnh RAW/JPG",
                    badge: "Hoàn thiện",
                    badgeClass: "border-[#34d399]/30 bg-[#34d399]/10 text-[#34d399]",
                  },
                  {
                    Icon: Film,
                    name: "Portrait · Hà Anh",
                    sub: "22 Jun · 380 ảnh đã chọn",
                    badge: "Retouch",
                    badgeClass: "border-[#d8b766]/35 bg-[#d8b766]/12 text-[#f3d88e]",
                  },
                  {
                    Icon: Building2,
                    name: "Lookbook · Horizon",
                    sub: "20 Jun · 96 ảnh studio",
                    badge: "Drive Sync",
                    badgeClass: "border-white/15 bg-white/[.05] text-[#cbc0b0]",
                  },
                ].map(({ Icon, name, sub, badge, badgeClass }) => (
                  <div
                    key={name}
                    className="flex items-center gap-3 rounded-lg border border-white/[.06] bg-[#101115] px-3 py-2.5"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-md border border-[#2a2722] bg-[#1c1813] text-[#d8b766]">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold text-[#f8f5ee]">{name}</p>
                      <p className="truncate text-[11px] text-[#8c8174]">{sub}</p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.06em] ${badgeClass}`}
                    >
                      {badge}
                    </span>
                  </div>
                ))}
              </div>

              {/* Sync status bar */}
              <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#d8b766]/25 bg-[#1c1813] px-3.5 py-3">
                <Cloud size={17} className="shrink-0 text-[#d8b766]" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="truncate font-semibold text-[#cbc0b0]">
                      Google Drive Sync · Tự động
                    </span>
                    <span className="font-mono font-bold text-[#f3d88e]">68%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full w-[68%] rounded-full bg-[#d8b766]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST MARQUEE ── */}
      <div className="overflow-hidden border-b border-[#2a2722] bg-[#101115] py-4" aria-label="Các studio đang sử dụng">
        <div className="reg-marquee flex items-center">
          {[...studioLogos, ...studioLogos].map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex shrink-0 items-center gap-2.5 whitespace-nowrap px-8 text-xs font-semibold uppercase tracking-[.12em] text-[#8c8174]"
            >
              <span className="size-1.5 rounded-full bg-[#d8b766]/60" aria-hidden="true" />
              {name}
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <section id="tinh-nang" className="scroll-mt-20 bg-[#07080a] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Giải pháp hợp nhất</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#f8f5ee] sm:text-4xl">
              Mọi thứ một Studio cần, trong một hệ thống
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#cbc0b0] sm:text-base">
              Decaz Agency OS kết nối liền mạch từ khâu giới thiệu thương hiệu đến chọn ảnh và bàn giao khách hàng.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {features.map((f) => (
              <article
                key={f.label}
                className="rounded-xl border border-[#2a2722] bg-[#101115] p-6 transition-colors duration-200 hover:border-[#d8b766]/40 hover:bg-[#14110f]"
              >
                <div className="grid size-11 place-items-center rounded-lg border border-[#d8b766]/25 bg-[#1c1813] text-[#d8b766]">
                  <f.icon size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-base font-bold text-[#f8f5ee]">{f.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[#cbc0b0]">{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── WORKFLOW ── */}
      <section id="workflow" className="scroll-mt-20 border-y border-[#2a2722] bg-[#14110f] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Quy trình khép kín</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#f8f5ee] sm:text-4xl">
              Từ thẻ nhớ đến bàn giao khách hàng
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#cbc0b0] sm:text-base">
              Decaz Agency tự động hóa từng bước lặp đi lặp lại, giúp ekip tập trung vào sáng tạo thay vì gửi link và lọc file thủ công.
            </p>
            <a
              href="#bang-gia"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#d8b766]/40 bg-[#1c1813] px-5 text-sm font-bold text-[#f3d88e] transition hover:border-[#d8b766] hover:bg-[#d8b766] hover:text-[#07080a]"
            >
              Trải nghiệm ngay <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <ol className="relative space-y-4">
            {workflow.map((s) => (
              <li
                key={s.n}
                className={`flex gap-4 rounded-xl border p-5 ${
                  s.accent
                    ? "border-[#d8b766]/50 bg-[#1c1813]"
                    : "border-[#2a2722] bg-[#101115]"
                }`}
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-lg font-mono text-xs font-bold ${
                    s.accent
                      ? "bg-[#d8b766] text-[#07080a]"
                      : "border border-[#2a2722] bg-[#14110f] text-[#d8b766]"
                  }`}
                >
                  {s.n}
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#f8f5ee]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-[#cbc0b0]">{s.sub}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="bang-gia" className="scroll-mt-20 bg-[#07080a] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Bảng giá minh bạch</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#f8f5ee] sm:text-4xl">
              Chọn gói phù hợp với quy mô Studio
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#cbc0b0] sm:text-base">
              Không ẩn phí. Bắt đầu ngay và nâng cấp linh hoạt khi studio mở rộng.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {plans.map((p) => {
              const isSelected = plan === p.id;
              const isHot = "hot" in p && p.hot;
              return (
                <article
                  key={p.id}
                  className={`relative flex flex-col rounded-2xl border p-6 transition-all duration-200 sm:p-7 ${
                    isSelected
                      ? "border-[#d8b766] bg-[#1c1813] ring-1 ring-[#d8b766]/40 shadow-[0_24px_60px_rgba(0,0,0,.55)]"
                      : isHot
                        ? "border-[#d8b766]/55 bg-[#1c1813] shadow-[0_20px_50px_rgba(0,0,0,.45)]"
                        : "border-[#2a2722] bg-[#101115] hover:border-white/20"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-extrabold tracking-tight text-[#f8f5ee]">
                        {p.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#8c8174]">{p.text}</p>
                    </div>
                    {isHot && (
                      <span className="shrink-0 rounded-full border border-[#d8b766]/45 bg-[#d8b766]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[.1em] text-[#f3d88e]">
                        Phổ biến
                      </span>
                    )}
                  </div>

                  <div className="mt-6 border-y border-[#2a2722] py-5">
                    <p className="text-3xl font-black tracking-tight text-[#f3d88e] sm:text-4xl">
                      {money(p.price)}
                    </p>
                    <p className="mt-1.5 text-xs text-[#8c8174]">
                      Thanh toán một lần · Sở hữu trọn bộ
                    </p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {p.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm leading-5 text-[#cbc0b0]"
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0 text-[#d8b766]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => selectPlan(p.id)}
                    className={`mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md px-5 text-sm font-bold transition active:scale-[.98] ${
                      isSelected || isHot
                        ? "bg-[#d8b766] text-[#07080a] hover:bg-[#f3d88e]"
                        : "border border-[#2a2722] bg-[#14110f] text-[#f8f5ee] hover:border-[#d8b766]/60 hover:text-[#f3d88e]"
                    }`}
                  >
                    {isSelected ? "Đang chọn gói này" : `Chọn gói ${p.name}`}
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── REGISTRATION FORM & CHECKOUT ── */}
      <section
        ref={formRef}
        className="scroll-mt-20 border-t border-[#2a2722] bg-[#14110f] px-4 py-16 sm:px-6 md:py-24 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          {plan && (
            <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:gap-4" aria-label="Tiến trình đăng ký">
              {["Chọn gói", "Thông tin Studio", "Xác nhận & SePay"].map((label, i) => {
                const idx = i + 1;
                const active = idx === (step === 1 ? 2 : 3);
                const done = (step === 1 && idx < 2) || (step === 2 && idx < 3);
                return (
                  <div key={label} className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`grid size-7 place-items-center rounded-full text-xs font-bold ${
                          done
                            ? "border border-[#d8b766]/50 bg-[#d8b766]/15 text-[#f3d88e]"
                            : active
                              ? "bg-[#d8b766] text-[#07080a]"
                              : "border border-[#2a2722] bg-[#101115] text-[#8c8174]"
                        }`}
                      >
                        {done ? <Check size={14} strokeWidth={3} /> : idx}
                      </span>
                      <span
                        className={`text-xs font-semibold sm:text-sm ${
                          active ? "text-[#f8f5ee]" : done ? "text-[#cbc0b0]" : "text-[#8c8174]"
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                    {i < 2 && (
                      <span
                        className={`hidden h-px w-8 sm:block ${
                          done ? "bg-[#d8b766]/50" : "bg-[#2a2722]"
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {!plan ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#2a2722] bg-[#101115] px-6 py-12 text-center sm:px-10">
              <div className="mx-auto grid size-12 place-items-center rounded-xl border border-[#d8b766]/35 bg-[#1c1813] text-[#d8b766]">
                <ArrowUp size={20} aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-xl font-extrabold text-[#f8f5ee]">
                Chọn gói dịch vụ ở trên để bắt đầu khởi tạo
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#8c8174]">
                Ngay khi chọn gói BASIC, MEDIUM hoặc PREMIUM, biểu mẫu cấu hình website và tên miền của studio sẽ mở ra tại đây.
              </p>
              <a
                href="#bang-gia"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md bg-[#d8b766] px-5 text-sm font-bold text-[#07080a] transition hover:bg-[#f3d88e]"
              >
                Xem bảng giá <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-8">
              {/* Main Form / Confirmation Panel */}
              <div className="rounded-2xl border border-[#2a2722] bg-[#101115] p-5 shadow-[0_24px_60px_rgba(0,0,0,.4)] sm:p-8">
                {step === 1 ? (
                  <>
                    <div className="border-b border-[#2a2722] pb-5">
                      <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#d8b766]">
                        Bước 2 / 3
                      </p>
                      <h2 className="mt-1.5 text-2xl font-extrabold text-[#f8f5ee]">
                        Thông tin Studio & tài khoản quản trị
                      </h2>
                      <p className="mt-1.5 text-sm text-[#8c8174]">
                        Dùng để khởi tạo tự động website, trang quản trị và quyền sở hữu studio của bạn.
                      </p>
                    </div>

                    {/* Visual Industry Picker */}
                    <div className="mt-6">
                      <span className="block text-xs font-bold uppercase tracking-[.1em] text-[#cbc0b0]">
                        Lĩnh vực & giao diện khởi tạo *
                      </span>
                      <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {[
                          {
                            id: "wedding",
                            title: "Studio Cưới (Wedding)",
                            desc: "Bố cục editorial trang nhã cho phóng sự cưới, pre-wedding & thiệp cưới.",
                          },
                          {
                            id: "concept",
                            title: "Studio Concept & Portrait",
                            desc: "Phong cách đậm chất nghệ thuật cho beauty, sinh nhật & thời trang.",
                          },
                        ].map((option) => {
                          const active = form.industry === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              onClick={() =>
                                setForm((current) => ({ ...current, industry: option.id }))
                              }
                              className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                                active
                                  ? "border-[#d8b766] bg-[#1c1813] ring-1 ring-[#d8b766]/30"
                                  : "border-[#2a2722] bg-[#07080a] hover:border-white/20"
                              }`}
                            >
                              <div>
                                <p className="text-sm font-bold text-[#f8f5ee]">
                                  {option.title}
                                </p>
                                <p className="mt-1 text-xs leading-5 text-[#8c8174]">
                                  {option.desc}
                                </p>
                              </div>
                              <span
                                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
                                  active
                                    ? "border-[#d8b766] bg-[#d8b766] text-[#07080a]"
                                    : "border-[#2a2722]"
                                }`}
                              >
                                {active && <Check size={12} strokeWidth={3} />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Fields */}
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                      <FieldInput
                        label="Tên Studio *"
                        placeholder="Ví dụ: Nắng Studio"
                        value={form.studio}
                        onChange={update("studio")}
                      />
                      <FieldInput
                        label="Người đại diện *"
                        placeholder="Nguyễn Minh Anh"
                        value={form.representative}
                        onChange={update("representative")}
                      />
                      <FieldInput
                        label="Email *"
                        type="email"
                        placeholder="contact@studio.vn"
                        value={form.email}
                        onChange={update("email")}
                        error={
                          clickedSubmit && taken.email
                            ? "Email này đã được sử dụng."
                            : undefined
                        }
                      />
                      <FieldInput
                        label="Số điện thoại *"
                        type="tel"
                        placeholder="0901 234 567"
                        value={form.phone}
                        onChange={update("phone")}
                        error={
                          clickedSubmit && taken.phone
                            ? "Số điện thoại đã tồn tại."
                            : undefined
                        }
                      />
                      <FieldInput
                        label="Địa chỉ Studio *"
                        placeholder="Quận 1, TP. Hồ Chí Minh"
                        value={form.address}
                        onChange={update("address")}
                      />
                      <FieldInput
                        label="Tên đăng nhập *"
                        placeholder="nangstudio"
                        value={form.username}
                        onChange={update("username")}
                        error={
                          clickedSubmit && taken.username
                            ? "Tên đăng nhập đã tồn tại."
                            : undefined
                        }
                      />

                      <div>
                        <FieldInput
                          label="Mật khẩu *"
                          type={show ? "text" : "password"}
                          placeholder="Tối thiểu 8 ký tự"
                          value={form.password}
                          onChange={update("password")}
                          error={
                            clickedSubmit &&
                            (!/[A-Z]/.test(form.password) ||
                              !/[a-z]/.test(form.password) ||
                              !/[!@#$%^&*(),.?":{}|<>]/.test(form.password) ||
                              form.password.length < 8)
                              ? "Mật khẩu chưa đạt yêu cầu bảo mật."
                              : undefined
                          }
                          suffix={
                            <button
                              type="button"
                              aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                setShow(!show);
                              }}
                              className="grid size-9 place-items-center rounded-md text-[#8c8174] transition hover:text-[#f8f5ee]"
                            >
                              {show ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                          }
                        />
                        <ul className="mt-2.5 space-y-1">
                          {passwordRules.map((rule) => (
                            <li
                              key={rule.label}
                              className={`flex items-center gap-1.5 text-xs transition-colors ${
                                rule.met ? "text-[#34d399]" : "text-[#8c8174]"
                              }`}
                            >
                              <CheckCircle2 size={13} aria-hidden="true" />
                              <span>{rule.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <FieldInput
                        label="Xác nhận mật khẩu *"
                        type={show ? "text" : "password"}
                        placeholder="Nhập lại mật khẩu"
                        value={form.confirm}
                        onChange={update("confirm")}
                        error={
                          form.confirm && form.confirm !== form.password
                            ? "Mật khẩu chưa khớp."
                            : clickedSubmit && form.password !== form.confirm
                              ? "Mật khẩu xác nhận chưa khớp."
                              : undefined
                        }
                      />
                    </div>

                    {/* Domain Section */}
                    <div className="mt-6 border-t border-[#2a2722] pt-6">
                      <p className="text-sm font-bold text-[#f8f5ee]">
                        {plan === "basic" ? "Subdomain miễn phí *" : "Tên miền riêng *"}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[#8c8174]">
                        {plan === "basic"
                          ? "Địa chỉ website tự động tạo ngay sau khi kích hoạt."
                          : "Nhập tên miền bạn muốn sử dụng (chúng tôi hỗ trợ trỏ DNS miễn phí)."}
                      </p>

                      {plan === "basic" ? (
                        <div className="mt-3">
                          <div
                            className={`flex items-stretch overflow-hidden rounded-lg border bg-[#07080a] transition ${
                              domFocused
                                ? "border-[#d8b766] ring-2 ring-[#d8b766]/20"
                                : clickedSubmit && (taken.domain || !isBasicDomainValid)
                                  ? "reg-shake border-[#fca5a5]"
                                  : "border-[#2a2722]"
                            }`}
                          >
                            <input
                              className="min-h-12 min-w-0 flex-1 bg-transparent px-3.5 text-sm text-[#f8f5ee] outline-none placeholder:text-[#8c8174]"
                              placeholder="ten-studio"
                              value={form.domain}
                              onFocus={() => setDomFocused(true)}
                              onBlur={() => setDomFocused(false)}
                              onChange={(e) => {
                                const val = e.target.value
                                  .toLowerCase()
                                  .replace(/[^a-z0-9-]/g, "");
                                setAvailabilityError(null);
                                setTaken({
                                  email: false,
                                  username: false,
                                  phone: false,
                                  domain: false,
                                });
                                setForm({ ...form, domain: val });
                              }}
                            />
                            <span className="flex shrink-0 items-center border-l border-[#2a2722] bg-[#14110f] px-3 font-mono text-xs font-semibold text-[#f3d88e]">
                              .tlgroup.site
                            </span>
                          </div>
                          {clickedSubmit && taken.domain && (
                            <p className="mt-1.5 text-xs text-[#fca5a5]">
                              Subdomain này đã được sử dụng.
                            </p>
                          )}
                          {clickedSubmit && !isBasicDomainValid && (
                            <p className="mt-1.5 text-xs text-[#fca5a5]">
                              Subdomain cần từ 3 đến 63 ký tự (chữ thường, số hoặc dấu gạch ngang).
                            </p>
                          )}
                        </div>
                      ) : (
                        <input
                          className="mt-3 min-h-12 w-full rounded-lg border border-[#2a2722] bg-[#07080a] px-3.5 text-sm text-[#f8f5ee] outline-none transition placeholder:text-[#8c8174] focus:border-[#d8b766] focus:ring-2 focus:ring-[#d8b766]/20"
                          placeholder="mystudio.com"
                          value={form.domain}
                          onChange={update("domain")}
                        />
                      )}
                    </div>

                    {availabilityError && (
                      <div className="mt-5 rounded-lg border border-[#fca5a5]/30 bg-[#fca5a5]/10 px-4 py-3 text-sm text-[#fca5a5]">
                        {availabilityError}
                      </div>
                    )}

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row-reverse">
                      <button
                        type="button"
                        disabled={isStep1Disabled}
                        onClick={handleConfirmStep1}
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#d8b766] px-6 text-sm font-bold text-[#07080a] transition hover:bg-[#f3d88e] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        {checkingAvailability ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Đang xác minh...
                          </>
                        ) : (
                          <>
                            Tiếp tục xác nhận <ArrowRight size={16} aria-hidden="true" />
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPlan(null)}
                        className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#2a2722] bg-[#07080a] px-5 text-sm font-semibold text-[#cbc0b0] transition hover:border-white/25 hover:text-[#f8f5ee]"
                      >
                        Chọn gói khác
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="border-b border-[#2a2722] pb-5">
                      <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#d8b766]">
                        Bước 3 / 3
                      </p>
                      <h2 className="mt-1.5 text-2xl font-extrabold text-[#f8f5ee]">
                        Xác nhận & thanh toán SePay
                      </h2>
                      <p className="mt-1.5 text-sm text-[#8c8174]">
                        Kiểm tra lại thông tin trước khi chuyển đến cổng thanh toán bảo mật.
                      </p>
                    </div>

                    <div className="mt-6 divide-y divide-[#2a2722] rounded-xl border border-[#2a2722] bg-[#07080a] px-4 sm:px-5">
                      {[
                        ["Tên Studio", form.studio],
                        ["Người đại diện", form.representative],
                        [
                          "Giao diện khởi tạo",
                          form.industry === "wedding"
                            ? "Studio Cưới (Wedding)"
                            : "Studio Concept & Portrait",
                        ],
                        ["Gói dịch vụ", selected?.name || ""],
                        ["Email", form.email],
                        ["Số điện thoại", form.phone],
                        ["Địa chỉ", form.address],
                        ["Tên đăng nhập", form.username],
                        ["Tên miền", domain],
                        ["Tổng thanh toán", money(selected?.price || 0)],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-start justify-between gap-4 py-3 text-sm"
                        >
                          <span className="text-[#8c8174]">{label}</span>
                          <span
                            className={`text-right font-bold break-all ${
                              label === "Tổng thanh toán"
                                ? "text-base text-[#f3d88e]"
                                : label === "Tên miền"
                                  ? "font-mono text-xs text-[#f8f5ee] sm:text-sm"
                                  : "text-[#f8f5ee]"
                            }`}
                          >
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#d8b766]/30 bg-[#1c1813] p-4">
                      <ShieldCheck
                        size={18}
                        className="mt-0.5 shrink-0 text-[#d8b766]"
                        aria-hidden="true"
                      />
                      <p className="text-xs leading-6 text-[#cbc0b0] sm:text-sm">
                        Studio sẽ được kích hoạt tự động ngay sau khi thanh toán thành công qua SePay. Link website, trang quản trị và license key sẽ hiển thị tại trang xác nhận.
                      </p>
                    </div>

                    {checkoutError && (
                      <div className="mt-5 rounded-lg border border-[#fca5a5]/30 bg-[#fca5a5]/10 px-4 py-3 text-sm text-[#fca5a5]">
                        {checkoutError}
                      </div>
                    )}

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row-reverse">
                      <button
                        type="button"
                        disabled={submittingCheckout}
                        onClick={checkout}
                        className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#d8b766] px-6 text-sm font-bold text-[#07080a] transition hover:bg-[#f3d88e] active:scale-[.98] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {submittingCheckout ? (
                          <>
                            <Loader2 size={16} className="animate-spin" /> Đang chuyển tới SePay...
                          </>
                        ) : (
                          <>
                            Thanh toán qua SePay <ArrowRight size={16} aria-hidden="true" />
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        disabled={submittingCheckout}
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#2a2722] bg-[#07080a] px-5 text-sm font-semibold text-[#cbc0b0] transition hover:border-white/25 hover:text-[#f8f5ee]"
                      >
                        Quay lại chỉnh sửa
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Order Summary Sidebar */}
              <aside className="rounded-2xl border border-[#2a2722] bg-[#1c1813] shadow-[0_24px_60px_rgba(0,0,0,.45)] lg:sticky lg:top-24">
                <div className="border-b border-[#2a2722] px-6 py-5">
                  <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#d8b766]">
                    Tóm tắt đơn hàng
                  </p>
                  <h3 className="mt-1 text-lg font-extrabold text-[#f8f5ee]">
                    Gói {selected?.name}
                  </h3>
                </div>

                <div className="space-y-4 p-6">
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#8c8174]">Phí khởi tạo gói</span>
                      <span className="font-bold text-[#f8f5ee]">
                        {money(selected?.price || 0)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[#8c8174]">
                        {plan === "basic" ? "Subdomain" : "Cấu hình tên miền"}
                      </span>
                      <span className="font-semibold text-[#34d399]">Miễn phí</span>
                    </div>
                  </div>

                  <div className="flex items-baseline justify-between border-y border-[#2a2722] py-4">
                    <span className="text-sm font-bold text-[#f8f5ee]">Tổng thanh toán</span>
                    <span className="text-2xl font-black tracking-tight text-[#f3d88e]">
                      {money(selected?.price || 0)}
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#2a2722] bg-[#101115] p-3.5">
                    <p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#d8b766]">
                      Địa chỉ website dự kiến
                    </p>
                    <p className="mt-1 break-all font-mono text-xs text-[#f8f5ee]">
                      {domain || `${slug}.tlgroup.site`}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8c8174]">
                      Quyền lợi đi kèm
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {selected?.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-5 text-[#cbc0b0]"
                        >
                          <Check
                            size={13}
                            className="mt-0.5 shrink-0 text-[#d8b766]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-center gap-2 rounded-lg border border-[#2a2722] bg-[#101115] px-3 py-2.5 text-xs text-[#8c8174]">
                    <Lock size={13} className="text-[#d8b766]" aria-hidden="true" />
                    <span>Thanh toán bảo mật qua SePay</span>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="scroll-mt-20 border-t border-[#2a2722] bg-[#101115] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 lg:grid-cols-[0.85fr_1.45fr] lg:gap-16">
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Giải đáp nhanh</Eyebrow>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#f8f5ee] sm:text-4xl">
              Câu hỏi thường gặp
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-7 text-[#cbc0b0]">
              Cần tư vấn thêm về gói dịch vụ hoặc tên miền riêng? Gửi email trực tiếp cho đội ngũ hỗ trợ.
            </p>
            <a
              href="mailto:contact@decazagency.vn"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-[#2a2722] bg-[#07080a] px-5 text-sm font-bold text-[#f8f5ee] transition hover:border-[#d8b766]/50 hover:text-[#f3d88e]"
            >
              Gửi email hỗ trợ
            </a>
          </div>

          <div className="divide-y divide-[#2a2722] overflow-hidden rounded-2xl border border-[#2a2722] bg-[#07080a]">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={faq.q} className={isOpen ? "bg-[#14110f]" : ""}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-bold text-[#f8f5ee] transition hover:text-[#f3d88e] sm:px-6 sm:text-base"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-[#d8b766] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="px-5 pb-5 text-sm leading-7 text-[#cbc0b0] sm:px-6">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="border-t border-[#2a2722] bg-[#07080a] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl border border-[#d8b766]/35 bg-[#1c1813] px-6 py-12 text-center sm:px-12 sm:py-16">
          <Eyebrow center>Bắt đầu ngay hôm nay</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black leading-tight tracking-tight text-[#f8f5ee] sm:text-4xl lg:text-5xl">
            Sẵn sàng vận hành Studio chuyên nghiệp hơn?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#cbc0b0] sm:text-base">
            Đồng hành cùng 2,400+ studio ảnh đang dùng Decaz Agency OS để tiết kiệm thời gian và nâng tầm trải nghiệm khách hàng.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#bang-gia"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#d8b766] px-7 text-sm font-bold text-[#07080a] transition hover:bg-[#f3d88e] active:scale-[.98]"
            >
              Đăng ký ngay <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="#tinh-nang"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-[#2a2722] bg-[#101115] px-7 text-sm font-bold text-[#f8f5ee] transition hover:border-[#d8b766]/50 hover:text-[#f3d88e]"
            >
              Xem lại tính năng
            </a>
          </div>
          <p className="mt-5 text-xs text-[#8c8174]">
            Kích hoạt tự động 10–30 giây · Thanh toán bảo mật SePay · Hỗ trợ triển khai
          </p>
        </div>
      </section>

      {/* ── LANDING FOOTER ── */}
      <footer className="border-t border-[#2a2722] bg-[#07080a] px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-[#8c8174] sm:flex-row">
          <p>© {new Date().getFullYear()} Decaz Agency OS. Bảo lưu mọi quyền.</p>
          <nav className="flex flex-wrap items-center gap-5" aria-label="Liên kết pháp lý">
            <Link href="/" className="transition hover:text-[#f3d88e]">
              Trang chủ
            </Link>
            <Link href="/chinh-sach-bao-mat" className="transition hover:text-[#f3d88e]">
              Chính sách bảo mật
            </Link>
            <Link href="/dieu-khoan-dich-vu" className="transition hover:text-[#f3d88e]">
              Điều khoản dịch vụ
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function Eyebrow({
  children,
  center,
}: {
  children: React.ReactNode;
  center?: boolean;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[.16em] text-[#d8b766] ${
        center ? "justify-center" : ""
      }`}
    >
      {!center && <span className="h-px w-4 bg-[#d8b766]" aria-hidden="true" />}
      {children}
    </p>
  );
}

function FieldInput({
  label,
  error,
  suffix,
  ...props
}: {
  label: string;
  error?: string;
  suffix?: React.ReactNode;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="block text-xs font-bold text-[#cbc0b0]">{label}</span>
      <div className="relative mt-2">
        <input
          {...props}
          className={`min-h-12 w-full rounded-lg border bg-[#07080a] px-3.5 text-sm text-[#f8f5ee] outline-none transition placeholder:text-[#8c8174] focus:border-[#d8b766] focus:ring-2 focus:ring-[#d8b766]/20 ${
            suffix ? "pr-11" : ""
          } ${error ? "reg-shake border-[#fca5a5]" : "border-[#2a2722]"}`}
        />
        {suffix && (
          <div className="absolute right-1.5 top-1/2 -translate-y-1/2">{suffix}</div>
        )}
      </div>
      {error && <span className="mt-1.5 block text-xs text-[#fca5a5]">{error}</span>}
    </label>
  );
}
