"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Button, Input } from "antd";
import {
  FilterOutlined,
  SearchOutlined,
  SettingOutlined,
} from "@ant-design/icons";

type NavItem = {
  key: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
  href?: string;
};

type FilterChip = {
  key: string;
  label: string;
  valueLabel?: string;
  onClick?: () => void;
};

type AppHeaderProps = {
  systemLabel?: string;
  logoSrc?: string;
  navItems?: NavItem[];
  filterTabs?: FilterChip[];
  searchPlaceholder?: string;
  actionLabel?: string;
  onActionClick?: () => void;
  avatarSrc?: string;
  className?: string;
  extra?: ReactNode;
};

const AppHeader = ({
  logoSrc = "/logo.svg",
  navItems = [],
  filterTabs = [],
  searchPlaceholder = "Tìm kiếm",
  actionLabel = "Quản lý đề tài",
  onActionClick,
  avatarSrc = "https://res.cloudinary.com/dubmd1vq9/image/upload/v1762748455/IMG_0254_1762748448178.png",
  className = "",
  extra = null,
}: AppHeaderProps) => {
  const pathname = usePathname();

  const mergedNavItems =
    navItems.length > 0
      ? navItems
      : [
        {
          key: "home",
          label: "Trang chủ",
          href: "/",
          active: pathname === "/",
        },
        {
          key: "list",
          label: "Danh sách",
          href: "/danhsach",
          active: pathname === "/danhsach",
        },
        {
          key: "plagiarism",
          label: "Kiểm soát đạo văn",
          href: "#",
          active: false,
        },
      ];

  return (
    <header
      className={`sticky top-0 z-40 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.08)] ${className}`}
    >
      <div className="mx-auto flex w-full flex-col">
        <div className="flex gap-4 px-6 py-4 items-start justify-between">
          <div className="flex w-full flex-col gap-4 lg:w-auto">
            <div className="flex items-center gap-3">
              {logoSrc ? (
                <div className="flex items-center justify-center h-[50px]">
                  <img
                    src={logoSrc}
                    alt="Logo"
                    className="object-contain h-full w-full"
                  />
                </div>
              ) : null}
              <div className="flex flex-col">
                <span className="text-xl uppercase font-semibold text-[#387338]">
                  Quản lý đề tài khoa học
                </span>
              </div>
            </div>

            {mergedNavItems.length ? (
              <nav className="flex flex-1 flex-wrap gap-2">
                {mergedNavItems.map((item) => {
                  const className = `flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${item.active
                      ? "border-[#387338] bg-[#387338]/10 text-[#387338]"
                      : "border-transparent text-slate-500 hover:border-slate-200 hover:bg-slate-50"
                    }`;

                  const content = (
                    <>
                      {item.icon ? (
                        <span className={item.active ? "text-[#387338]" : ""}>
                          {item.icon}
                        </span>
                      ) : null}
                      {item.label}
                    </>
                  );

                  if (item.href) {
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        className={className}
                        onClick={item.onClick}
                      >
                        {content}
                      </Link>
                    );
                  }

                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={item.onClick}
                      className={className}
                    >
                      {content}
                    </button>
                  );
                })}
              </nav>
            ) : null}
          </div>

          <div className="w-[300px]">
            <Input
              placeholder={searchPlaceholder}
              suffix={<SearchOutlined className="text-slate-400" />}
              allowClear
              className="h-10! rounded-full! border-slate-200! bg-slate-50! px-4! text-sm! hover:border-slate-300! focus:border-[#0B62A4]!"
            />
          </div>

          <div className="flex w-full flex-col gap-3 lg:w-auto lg:flex-row lg:items-center lg:gap-4">
            <div className="flex items-center gap-3">
              <Button
                icon={<SettingOutlined />}
                className="rounded-full border border-slate-200 text-[#0B62A4]"
                onClick={onActionClick}
              >
                {actionLabel}
              </Button>
              <Avatar
                size={40}
                src={avatarSrc}
                className="border border-slate-200 shadow-sm"
              />
            </div>
          </div>
        </div>

        {extra}
      </div>
    </header>
  );
};

export default AppHeader;

