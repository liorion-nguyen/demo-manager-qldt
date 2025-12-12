"use client";

import AppHeader from "@/components/layout/app-header";
import type { TableColumnsType } from "antd";
import {
  ArrowLeftOutlined,
  HomeOutlined,
  UnorderedListOutlined,
  SafetyCertificateOutlined,
  UpOutlined,
  DownOutlined,
} from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { userRecords, type UserProject, type UserRecord } from "./data";
import Link from "next/link";
import BaseTable from "@/components/table/base-table";
import { useState } from "react";

const projectColumns: TableColumnsType<UserProject> = [
  {
    title: "Thông tin đề tài",
    children: [
      {
        title: "Tên đề tài",
        dataIndex: "title",
        key: "title",
        width: 280,
        render: (value: string, record) => (
          <Link href={`/danhsach/${record.id}`} className="text-[#2f855a]! hover:text-[#14532d]! hover:underline!">
            {value}
          </Link>
        ),
      },
      {
        title: "Năm",
        dataIndex: "year",
        key: "year",
        width: 90,
        align: "center",
      },
      {
        title: "Cấp đề tài",
        dataIndex: "level",
        key: "level",
        width: 160,
      },
      {
        title: "Xếp loại",
        dataIndex: "classification",
        key: "classification",
        width: 120,
      },
    ],
  },
  {
    title: "Thông tin cán bộ (thời điểm thực hiện đề tài)",
    children: [
      {
        title: "Vai trò",
        dataIndex: "role",
        key: "role",
        width: 120,
      },
      {
        title: "Học hàm",
        dataIndex: "academicRank",
        key: "academicRank",
        width: 110,
      },
      {
        title: "Học vị",
        dataIndex: "degree",
        key: "degree",
        width: 100,
      },
      {
        title: "Chức vụ",
        dataIndex: "position",
        key: "position",
        width: 160,
      },
      {
        title: "Đơn vị",
        dataIndex: "unit",
        key: "unit",
        width: 240,
      },
    ],
  },
];

const navItems = [
  {
    key: "home",
    label: "Trang chủ",
    icon: <HomeOutlined />,
    href: "/",
    active: false,
  },
  {
    key: "list",
    label: "Danh sách",
    icon: <UnorderedListOutlined />,
    href: "/danhsach",
    active: true,
  },
  {
    key: "plagiarism",
    label: "Kiểm soát đạo văn",
    icon: <SafetyCertificateOutlined />,
    href: "#",
    active: false,
  },
];

const UserDetailPageContent = ({ id }: { id: string }) => {
  const router = useRouter();
  const user: UserRecord | undefined = userRecords.find((item) => item.id === id);

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white px-8 py-6 shadow-sm">
          <p className="text-slate-600">Không tìm thấy thông tin cán bộ.</p>
        </div>
      </div>
    );
  }

  const [showSummary, setShowSummary] = useState(true);

  return (
    <div className="min-h-screen bg-slate-100 pb-10">
      <AppHeader
        navItems={navItems}
        extra={
          <div className="flex flex-col gap-2 relative px-8 pb-4">
            <h1 className="text-lg font-bold text-[#387338]">{user.name}</h1>
            {showSummary ? (
              <div className="grid gap-x-12 gap-y-2 md:grid-cols-2 lg:grid-cols-4">
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Chức vụ: </span>
                  {user.position}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Đơn vị: </span>
                  {user.unit}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Học hàm: </span>
                  {user.academicRank}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Học vị: </span>
                  {user.degree}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Thư điện tử: </span>
                  {user.email}
                </div>
                <div className="text-sm text-slate-600">
                  <span className="font-semibold text-slate-500">Số điện thoại: </span>
                  {user.phone}
                </div>
              </div>
            ) : null}

            <button
              type="button"
              onClick={() => setShowSummary((prev) => !prev)}
              className="absolute bottom-[-10px] left-1/2 translate-x-1/2 rounded-[6px] border border-slate-200 text-sm bg-white font-medium text-slate-600 transition hover:border-[#387338] hover:text-[#387338] w-6 h-6"
            >
              {showSummary ? <UpOutlined /> : <DownOutlined />}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="absolute top-0 right-0 flex items-center gap-1 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-[#387338] hover:text-[#387338] mr-2"
            >
              <ArrowLeftOutlined />
            </button>
          </div>
        }
      />

      <div className="mx-auto flex w-full flex-col gap-6 px-6 pb-8 pt-6">
        <h1 className="text-lg font-bold text-slate-700">Danh sách đề tài đã tham gia</h1>
        <BaseTable<UserProject>
          columns={projectColumns}
          dataSource={user.projects}
          pagination={false}
          tableClassName="user-table"
          tableSize="small"
          scroll={{ x: "max-content" }}
          rowKey="id"
        />
      </div>
    </div>
  );
};

export default UserDetailPageContent;

