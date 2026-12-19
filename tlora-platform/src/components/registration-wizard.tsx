"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";

const plans = [
  {
    id: "basic",
    name: "Basic",
    price: 2000,
    text: "Dành cho studio mới vận hành",
    features: [
      "RAW Selector lọc ảnh",
      "Website Portfolio",
      "Cổng chọn ảnh trực tuyến",
      "Google Drive cá nhân",
      "Subdomain miễn phí",
    ],
  },
  {
    id: "medium",
    name: "Medium",
    price: 3000,
    text: "Gói phổ biến cho studio đang mở rộng",
    hot: true,
    features: [
      "Toàn bộ tính năng Basic",
      "2TB Cloud Storage",
      "Tên miền riêng",
      "Tuỳ chỉnh logo và bảng màu",
      "Hỗ trợ cài đặt",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 4000,
    text: "Giải pháp trọn gói theo nhận diện riêng",
    features: [
      "Toàn bộ tính năng Medium",
      "Thiết kế theo thương hiệu",
      "Landing Page riêng",
      "Thiệp cưới online",
      "Hỗ trợ mua tên miền và triển khai 1:1",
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

const capabilities = [
  {
    group: "Lọc ảnh",
    label: "RAW Selector",
    desc: "Phân loại RAW và JPG tự động, giữ file gốc cho hậu kỳ và tạo bản xem nhẹ cho khách chọn.",
  },
  {
    group: "Lưu trữ",
    label: "Drive Sync",
    desc: "Đồng bộ theo đúng cấu trúc thư mục FILE GỐC và FILE CHỈNH SỬA trên Google Drive.",
  },
  {
    group: "Khách hàng",
    label: "Client Portal",
    desc: "Mỗi buổi chụp có một liên kết riêng để khách xem ảnh, chấm chọn và ghi chú chỉnh sửa trên trình duyệt.",
  },
  {
    group: "Hiển thị",
    label: "Website Studio",
    desc: "Khởi tạo website với giao diện Wedding hoặc Concept, tự động tối ưu trên máy tính và điện thoại.",
  },
  {
    group: "Quản trị",
    label: "CMS tích hợp",
    desc: "Chỉnh sửa nội dung, bài viết, thư viện ảnh và cài đặt thương hiệu trong một trình quản trị duy nhất.",
  },
  {
    group: "Bản quyền",
    label: "License Cloud",
    desc: "Cấp phát và gia hạn license phần mềm gắn liền với tài khoản quản trị của studio.",
  },
];

const workflow = [
  {
    n: "01",
    title: "Import thẻ nhớ",
    sub: "Nạp toàn bộ ảnh từ thẻ SD hoặc thư mục máy tính vào đúng job của khách hàng.",
  },
  {
    n: "02",
    title: "Tách RAW và JPG",
    sub: "Tách riêng file RAW cho đội retouch và tạo ảnh JPG xem trước để tải nhanh.",
  },
  {
    n: "03",
    title: "Đồng bộ Drive",
    sub: "Tự tạo thư mục khách hàng trên Google Drive mà không cần thao tác thủ công.",
  },
  {
    n: "04",
    title: "Khách chọn ảnh",
    sub: "Gửi một liên kết duy nhất để khách chọn ảnh yêu thích và ghi chú chỉnh sửa.",
  },
  {
    n: "05",
    title: "Hậu kỳ theo mã",
    sub: "Nhận danh sách mã ảnh đã chọn để lọc nhanh trong Lightroom hoặc Photoshop.",
  },
  {
    n: "06",
    title: "Bàn giao hoàn thiện",
    sub: "Tải file hoàn thiện lên album riêng để khách tải về ở chất lượng cao.",
    accent: true,
  },
];

const faqs = [
  {
    q: "Sau khi thanh toán bao lâu thì website studio hoạt động?",
    a: "Hệ thống tự động khởi tạo website, trang quản trị CMS, tài khoản và license sau khi SePay xác nhận giao dịch.",
  },
  {
    q: "Drive Sync hoạt động với Google Drive như thế nào?",
    a: "Decaz Agency OS kết nối trực tiếp Google Drive cá nhân ở gói Basic hoặc dùng 2TB Cloud Storage từ gói Medium để đồng bộ thư mục khách hàng.",
  },
  {
    q: "Khách hàng có cần tạo tài khoản để chọn ảnh không?",
    a: "Không. Khách chỉ cần mở liên kết album riêng tư trên trình duyệt điện thoại hoặc máy tính.",
  },
  {
    q: "Có thể dùng tên miền riêng thay cho subdomain không?",
    a: "Gói Basic đi kèm subdomain miễn phí dạng ten-studio.tlgroup.site. Từ gói Medium trở lên hỗ trợ gắn tên miền riêng.",
  },
  {
    q: "Ảnh gốc của studio được lưu ở đâu?",
    a: "Ảnh gốc nằm trên Google Drive hoặc Cloud Storage của studio. Hệ thống chỉ đồng bộ metadata và ảnh xem trước.",
  },
];

const money = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ";

export function RegistrationWizard() {
  const [plan, setPlan] = useState<Plan | null>("medium");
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
        // Final confirmation surfaces verification errors.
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
          plan: selected.name.toUpperCase(),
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
      label: "Có chữ hoa và chữ thường",
      met: /[A-Z]/.test(form.password) && /[a-z]/.test(form.password),
    },
    {
      label: "Có ký tự đặc biệt",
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
    <div className="dr-page">
      {/* Masthead */}
      <header className="dr-masthead">
        <div className="dr-container dr-masthead-inner">
          <Link href="/dang-ky-studio" className="dr-wordmark">
            Decaz Agency
          </Link>
          <nav className="dr-nav" aria-label="Điều hướng trang đăng ký">
            <a href="#quy-trinh">Quy trình</a>
            <a href="#tinh-nang">Hệ thống</a>
            <a href="#bang-gia">Bảng giá</a>
            <a href="#faq">Câu hỏi</a>
          </nav>
          <div className="dr-masthead-actions">
            <Link href="/dang-nhap" className="dr-link-quiet">
              Đăng nhập
            </Link>
            <a href="#bang-gia" className="dr-btn dr-btn-primary dr-btn-sm">
              Đăng ký studio
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Settled Hero */}
        <section className="dr-hero">
          <div className="dr-container dr-hero-grid">
            <div>
              <h1 className="dr-hero-title">Hệ điều hành cho studio ảnh</h1>
              <p className="dr-hero-lede">
                Website thương hiệu, chọn ảnh online và đồng bộ Google Drive.
              </p>
              <div className="dr-hero-actions">
                <a href="#bang-gia" className="dr-btn dr-btn-primary">
                  Đăng ký studio
                </a>
                <a href="#quy-trinh" className="dr-btn">
                  Xem quy trình
                </a>
              </div>
            </div>

            <figure className="dr-plate-figure">
              <div className="dr-plate-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/concept/concept-14.webp"
                  alt="Không gian chụp ảnh chân dung studio"
                  fetchPriority="high"
                />
              </div>
              <figcaption className="dr-plate-caption">
                <span>Plate 01</span>
                <span>Decaz Agency Studio OS</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Contact Strip Workflow */}
        <section id="quy-trinh" className="dr-well dr-section">
          <div className="dr-container">
            <div className="dr-section-head">
              <h2 className="dr-section-title">Từ thẻ nhớ đến bàn giao</h2>
              <p className="dr-section-note">
                Sáu bước khép kín để ekip tập trung vào buổi chụp thay vì gửi từng thư mục và dò mã ảnh bằng tay.
              </p>
            </div>
            <ol className="dr-contact-strip">
              {workflow.map((s) => (
                <li
                  key={s.n}
                  className={`dr-contact-step ${s.accent ? "dr-contact-step--end" : ""}`}
                >
                  <span className="dr-contact-num">{s.n}</span>
                  <h3>{s.title}</h3>
                  <p>{s.sub}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Collector's Sheet (Capabilities) */}
        <section id="tinh-nang" className="dr-section">
          <div className="dr-container">
            <div className="dr-section-head">
              <h2 className="dr-section-title">Sáu công cụ trong một gói</h2>
              <p className="dr-section-note">
                Mỗi studio sau khi khởi tạo nhận đủ website, cổng khách hàng, đồng bộ lưu trữ và trang quản trị CMS.
              </p>
            </div>
            <ul className="dr-sheet">
              {capabilities.map((item) => (
                <li key={item.label} className="dr-sheet-row">
                  <span className="dr-sheet-label">{item.group}</span>
                  <div className="dr-sheet-value">
                    <h3>{item.label}</h3>
                    <p>{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing Table & Registration Choice Sheet */}
        <section id="bang-gia" className="dr-well dr-section">
          <div className="dr-container">
            <div className="dr-section-head">
              <h2 className="dr-section-title">Bảng giá và khởi tạo</h2>
              <p className="dr-section-note">
                Thanh toán một lần qua SePay. Chọn gói phù hợp bên dưới để điền thông tin khởi tạo studio.
              </p>
            </div>

            <div className="dr-pricing-table-wrap">
              <table className="dr-pricing-table">
                <thead>
                  <tr>
                    <th>Gói</th>
                    <th>Chi phí</th>
                    <th>Quyền lợi</th>
                    <th aria-label="Hành động" />
                  </tr>
                </thead>
                <tbody>
                  {plans.map((p) => {
                    const isSelected = plan === p.id;
                    const isHot = "hot" in p && p.hot;
                    return (
                      <tr
                        key={p.id}
                        className={`${isHot ? "dr-plan-row--hot" : ""} ${isSelected ? "dr-plan-row--selected" : ""}`.trim()}
                      >
                        <td>
                          <div className="dr-plan-name">{p.name}</div>
                          <div className="dr-plan-sub">{p.text}</div>
                        </td>
                        <td>
                          <div className="dr-plan-price">{money(p.price)}</div>
                        </td>
                        <td>
                          <ul className="dr-plan-list">
                            {p.features.map((feat) => (
                              <li key={feat}>{feat}</li>
                            ))}
                          </ul>
                        </td>
                        <td className="dr-plan-action-cell">
                          <button
                            type="button"
                            onClick={() => selectPlan(p.id)}
                            className={`dr-btn ${isSelected ? "dr-btn-primary" : ""}`}
                          >
                            {isSelected ? "Đang chọn" : `Chọn ${p.name}`}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Live Registration & SePay Checkout Sheet */}
            <div ref={formRef} className="dr-reg-layout">
              <div>
                <div className="dr-step-strip" aria-label="Tiến trình đăng ký">
                  {[
                    { n: "01", label: "Chọn gói" },
                    { n: "02", label: "Thông tin studio" },
                    { n: "03", label: "Thanh toán SePay" },
                  ].map((s, idx) => {
                    const currentNum = step === 1 ? 2 : 3;
                    const pos = idx + 1;
                    const isActive = pos === currentNum;
                    const isDone = pos < currentNum;
                    return (
                      <div
                        key={s.n}
                        className={`dr-step-item ${isActive ? "dr-step-item--active" : ""} ${isDone ? "dr-step-item--done" : ""}`.trim()}
                      >
                        <span className="dr-step-n">{s.n}</span>
                        <span>{s.label}</span>
                      </div>
                    );
                  })}
                </div>

                {step === 1 ? (
                  <div>
                    <div className="dr-field">
                      <span className="dr-label">Chọn giao diện khởi tạo</span>
                      <div className="dr-choice-grid" role="radiogroup" aria-label="Lĩnh vực studio">
                        {[
                          {
                            id: "wedding",
                            n: "01",
                            title: "Studio Cưới",
                            desc: "Giao diện Wedding cho phóng sự cưới và thiệp cưới",
                          },
                          {
                            id: "concept",
                            n: "02",
                            title: "Studio Concept",
                            desc: "Giao diện Concept cho chân dung, beauty và thời trang",
                          },
                        ].map((option) => {
                          const active = form.industry === option.id;
                          return (
                            <button
                              key={option.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() =>
                                setForm((current) => ({ ...current, industry: option.id }))
                              }
                              className={`dr-choice-cell ${active ? "dr-choice-cell--selected" : ""}`}
                            >
                              <span className="dr-choice-num">{option.n}</span>
                              <span className="dr-choice-title">{option.title}</span>
                              <span className="dr-choice-desc">{option.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="dr-form-grid">
                      <FieldInput
                        label="Tên studio"
                        placeholder="Nắng Studio"
                        value={form.studio}
                        onChange={update("studio")}
                      />
                      <FieldInput
                        label="Người đại diện"
                        placeholder="Nguyễn Minh Anh"
                        value={form.representative}
                        onChange={update("representative")}
                      />
                      <FieldInput
                        label="Email"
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
                        label="Số điện thoại"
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
                        label="Địa chỉ studio"
                        placeholder="Quận 1, TP. Hồ Chí Minh"
                        value={form.address}
                        onChange={update("address")}
                      />
                      <FieldInput
                        label="Tên đăng nhập"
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
                          label="Mật khẩu"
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
                              ? "Mật khẩu chưa đạt yêu cầu."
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
                              className="dr-input-suffix"
                            >
                              {show ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                            </button>
                          }
                        />
                        <ul className="dr-rules">
                          {passwordRules.map((rule) => (
                            <li key={rule.label} data-met={rule.met ? "true" : "false"}>
                              {rule.label}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <FieldInput
                        label="Xác nhận mật khẩu"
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

                    <div className="dr-field" style={{ marginTop: "var(--space-lg)" }}>
                      <label className="dr-label" htmlFor="studio-domain-input">
                        {plan === "basic" ? "Subdomain miễn phí" : "Tên miền riêng"}
                      </label>
                      {plan === "basic" ? (
                        <>
                          <div
                            className={`dr-domain-row ${domFocused ? "dr-domain-row--focus" : ""} ${clickedSubmit && (taken.domain || !isBasicDomainValid) ? "dr-domain-row--error" : ""}`.trim()}
                          >
                            <input
                              id="studio-domain-input"
                              className="dr-domain-input"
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
                            <span className="dr-domain-suffix">.tlgroup.site</span>
                          </div>
                          {clickedSubmit && taken.domain && (
                            <span className="dr-error-msg">Subdomain này đã được sử dụng.</span>
                          )}
                          {clickedSubmit && !isBasicDomainValid && (
                            <span className="dr-error-msg">
                              Subdomain cần từ 3 đến 63 ký tự.
                            </span>
                          )}
                        </>
                      ) : (
                        <input
                          id="studio-domain-input"
                          className="dr-input"
                          placeholder="mystudio.com"
                          value={form.domain}
                          onChange={update("domain")}
                        />
                      )}
                    </div>

                    {availabilityError && (
                      <div className="dr-alert" role="alert">
                        {availabilityError}
                      </div>
                    )}

                    <div className="dr-form-actions">
                      <button
                        type="button"
                        disabled={isStep1Disabled}
                        onClick={handleConfirmStep1}
                        className="dr-btn dr-btn-primary"
                      >
                        {checkingAvailability ? "Đang xác minh" : "Xác nhận thông tin"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="dr-ledger-rows">
                      {[
                        ["Studio", form.studio],
                        ["Người đại diện", form.representative],
                        [
                          "Giao diện",
                          form.industry === "wedding" ? "Studio Cưới" : "Studio Concept",
                        ],
                        ["Gói", selected?.name || ""],
                        ["Email", form.email],
                        ["Số điện thoại", form.phone],
                        ["Địa chỉ", form.address],
                        ["Tên đăng nhập", form.username],
                        ["Tên miền", domain],
                        ["Tổng thanh toán", money(selected?.price || 0)],
                      ].map(([label, value]) => (
                        <div key={label} className="dr-ledger-row">
                          <span>{label}</span>
                          <span>{value}</span>
                        </div>
                      ))}
                    </div>

                    <p className="dr-notice">
                      Sau khi hoàn tất thanh toán qua SePay, liên kết website, trang quản trị và mã bản quyền sẽ hiển thị tại trang xác nhận.
                    </p>

                    {checkoutError && (
                      <div className="dr-alert" role="alert">
                        {checkoutError}
                      </div>
                    )}

                    <div className="dr-form-actions">
                      <button
                        type="button"
                        disabled={submittingCheckout}
                        onClick={checkout}
                        className="dr-btn dr-btn-primary"
                      >
                        {submittingCheckout ? "Đang chuyển SePay" : "Thanh toán SePay"}
                      </button>
                      <button
                        type="button"
                        disabled={submittingCheckout}
                        onClick={() => setStep(1)}
                        className="dr-btn"
                      >
                        Chỉnh sửa lại
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Summary Ledger */}
              <aside className="dr-ledger" aria-label="Tóm tắt đơn hàng">
                <h3 className="dr-ledger-title">Đơn hàng khởi tạo</h3>
                <div className="dr-ledger-rows">
                  <div className="dr-ledger-row">
                    <span>Gói đã chọn</span>
                    <span>{selected?.name}</span>
                  </div>
                  <div className="dr-ledger-row">
                    <span>{plan === "basic" ? "Subdomain" : "Tên miền"}</span>
                    <span>{domain || `${slug}.tlgroup.site`}</span>
                  </div>
                  <div className="dr-ledger-row">
                    <span>Cấu hình ban đầu</span>
                    <span>Miễn phí</span>
                  </div>
                  <div className="dr-ledger-row">
                    <span>Cổng thanh toán</span>
                    <span>SePay</span>
                  </div>
                </div>
                <div className="dr-ledger-total">
                  <span>Tổng thanh toán</span>
                  <span className="dr-ledger-price">{money(selected?.price || 0)}</span>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Questions as Rows */}
        <section id="faq" className="dr-section">
          <div className="dr-container">
            <div className="dr-section-head">
              <h2 className="dr-section-title">Câu hỏi thường gặp</h2>
              <p className="dr-section-note">
                Cần hỗ trợ thêm về tên miền riêng hoặc triển khai, gửi thư về{" "}
                <a href="mailto:contact@decazagency.vn" className="dr-link-quiet">
                  contact@decazagency.vn
                </a>
                .
              </p>
            </div>
            <div className="dr-faq-list">
              {faqs.map((faq, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={faq.q} className="dr-faq-item">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="dr-faq-trigger"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        style={{
                          flexShrink: 0,
                          transform: isOpen ? "rotate(180deg)" : "none",
                          transition: "transform var(--dur-short) var(--ease-out)",
                        }}
                      />
                    </button>
                    {isOpen && <p className="dr-faq-answer">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Short Closing Band */}
        <section className="dr-well dr-close-band">
          <div className="dr-container dr-close-inner">
            <h2 className="dr-section-title">Khởi tạo không gian studio ngay hôm nay</h2>
            <a href="#bang-gia" className="dr-btn dr-btn-primary">
              Đăng ký studio
            </a>
          </div>
        </section>
      </main>

      {/* Letter Close Footer */}
      <footer className="dr-footer">
        <div className="dr-container dr-footer-letter">
          <span className="dr-wordmark">Decaz Agency</span>
          <nav className="dr-footer-links" aria-label="Liên kết cuối trang">
            <Link href="/">Trang chủ</Link>
            <Link href="/chinh-sach-bao-mat">Chính sách bảo mật</Link>
            <Link href="/dieu-khoan-dich-vu">Điều khoản dịch vụ</Link>
            <a href="mailto:contact@decazagency.vn">contact@decazagency.vn</a>
          </nav>
        </div>
      </footer>
    </div>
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
    <label className="dr-field">
      <span className="dr-label">{label}</span>
      <div className="dr-input-wrap">
        <input
          {...props}
          className={`dr-input ${error ? "dr-input--error" : ""}`.trim()}
        />
        {suffix}
      </div>
      {error && <span className="dr-error-msg">{error}</span>}
    </label>
  );
}
