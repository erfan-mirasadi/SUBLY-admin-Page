import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { MenuIcon, XIcon } from "lucide-react";
import { useAuth } from "@/components/AuthGate";
import { signOut } from "@/services/apiAuth";

const sections = [
  {
    title: "فروش",
    links: [
      { name: "سفارش‌ها", href: "/customers/orders" },
      { name: "قیمت‌ها", href: "/dashboard/pricing" },
      { name: "نرخ ارز", href: "/dashboard/currencies" },
      { name: "تنظیمات", href: "/dashboard/settings" },
      { name: "کد تخفیف", href: "/dashboard/coupons" },
    ],
  },
  {
    title: "کاتالوگ",
    links: [
      { name: "محصولات", href: "/product/allProducts" },
      { name: "دسته‌بندی‌ها", href: "/product/categories" },
      { name: "شرکت‌ها", href: "/product/companies" },
    ],
  },
  {
    title: "سایر",
    links: [
      { name: "مشتری‌ها", href: "/customers/users" },
      { name: "آمار و حساب من", href: "/dashboard" },
    ],
  },
];

export default function SlideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useRouter();
  const user = useAuth();
  const Icon = isOpen ? XIcon : MenuIcon;

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 right-4 z-40 flex size-12 cursor-pointer items-center justify-center rounded-full border border-[#AC6AFF]/90 bg-[#1B1B2E] text-white shadow-xl lg:hidden"
      >
        <Icon />
      </button>
      <nav
        aria-label="منوی پنل"
        className={`fixed top-0 left-0 z-20 flex h-dvh w-[215px] flex-col border-r border-[#252134] bg-[#1B1B2E] transition-transform duration-300 lg:visible lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "invisible -translate-x-full"
        }`}
      >
        <div className="p-6">
          <span className="text-3xl font-bold text-amber-50">SUBLY</span>
          <p dir="ltr" className="mt-2 truncate text-right text-xs text-gray-400">
            {user.user_metadata.name || user.email}
          </p>
        </div>
        <div className="flex-1 space-y-6 overflow-y-auto px-5">
          {sections.map((section) => (
            <div key={section.title}>
              <p className="mb-2 text-xs text-gray-500">{section.title}</p>
              {section.links.map(({ name, href }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className="block rounded-xl px-3 py-2 text-sm text-gray-300 hover:text-[#C9A2FF] aria-[current=page]:bg-[#252134] aria-[current=page]:text-[#C9A2FF]"
                >
                  {name}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={signOut}
          className="m-5 cursor-pointer rounded-xl py-2 text-gray-300 hover:text-[#C9A2FF]"
        >
          خروج
        </button>
      </nav>
    </>
  );
}
