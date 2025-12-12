"use client";

import AppHeader from "@/components/layout/app-header";
import { Collapse, Space, Table } from "antd";
import type { TableColumnsType } from "antd";
import type { ReactNode } from "react";
import {
    ArrowLeftOutlined,
    DownloadOutlined,
    HomeOutlined,
    SafetyCertificateOutlined,
    UnorderedListOutlined,
    UpOutlined,
    DownOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { researchRecords } from "./data";

type Member = {
    id: string;
    name: string;
    role: string;
    position: string;
    unit: string;
    degree: string;
    academicRank: string;
};

type Attachment = {
    id: string;
    displayName: string;
    category: string;
    extension: string;
    size: string;
    url: string;
};

type DetailData = {
    summary: string;
    members: Member[];
    attachments: Attachment[];
};

const mockMembers: Member[] = [
    {
        id: "m1",
        name: "Đặng Anh Tuấn",
        role: "Chủ nhiệm",
        position: "Trưởng phòng",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Tiến sĩ",
        academicRank: "Thạc sĩ",
    },
    {
        id: "m2",
        name: "Đặng Văn Công",
        role: "Chủ nhiệm",
        position: "Trưởng phòng",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Thạc sĩ",
        academicRank: "Thạc sĩ",
    },
    {
        id: "m3",
        name: "Nguyễn Trương Châu Linh",
        role: "Thư ký",
        position: "Chuyên viên",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Cử nhân",
        academicRank: "Cử nhân",
    },
    {
        id: "m4",
        name: "Nguyễn Tấn Tài",
        role: "Thành viên chính",
        position: "Phó Trưởng phòng",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Cử nhân",
        academicRank: "Cử nhân",
    },
    {
        id: "m5",
        name: "Hoàng Thị Hồng Vân",
        role: "Thành viên chính",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Thạc sĩ",
        academicRank: "Thạc sĩ",
    },
    {
        id: "m6",
        name: "Võ Minh Thắng",
        role: "Thành viên chính",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Kĩ sư",
        academicRank: "Kĩ sư",
    },
    {
        id: "m7",
        name: "Nguyễn Thị Thanh Phượng",
        role: "Thành viên chính",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực IV",
        degree: "Cử nhân",
        academicRank: "Cử nhân",
    },
];

const mockAttachments: Attachment[] = [
    {
        id: "a1",
        displayName: "B07.2023 Tóm tắt.pdf",
        category: "Tóm tắt",
        extension: ".pdf",
        size: "906,22 KB",
        url: "#",
    },
    {
        id: "a2",
        displayName: "B07.2023 Nội dung.pdf",
        category: "Nội dung",
        extension: ".pdf",
        size: "3,38 MB",
        url: "#",
    },
];

const detailData: DetailData = {
    summary:
        "Đề tài “Vận dụng mô hình thống kê vào chọn mẫu hồ sơ đối chiếu thuế trong kiểm toán báo cáo tài chính của KTNN” tập trung nghiên cứu nội dung trọng tâm: đề xuất giải pháp áp dụng mô hình thống kê trong hoạt động chọn mẫu hồ sơ đối chiếu thuế, phân tích dữ liệu thống kê đến xây dựng lộ trình đầu tư và trang bị công cụ; đánh giá hiệu quả việc vận dụng thông tin thu thập được để phát hiện gian lận, hành vi lợi nhuận trên báo cáo tài chính và đề xuất tiêu chí áp dụng trong thực tế.",
    members: mockMembers,
    attachments: mockAttachments,
};

const memberColumns: TableColumnsType<Member> = [
    {
        title: "Họ và tên",
        dataIndex: "name",
        key: "name",
        render: (value: string) => (
            <Link href="#" className="text-[#2f855a]! hover:text-[#14532d]! hover:underline!">
                {value}
            </Link>
        ),
    },
    { title: "Vai trò", dataIndex: "role", key: "role" },
    { title: "Chức vụ", dataIndex: "position", key: "position" },
    { title: "Đơn vị", dataIndex: "unit", key: "unit" },
    { title: "Học hàm", dataIndex: "academicRank", key: "academicRank" },
    { title: "Học vị", dataIndex: "degree", key: "degree" },
];

const attachmentColumns: TableColumnsType<Attachment> = [
    {
        title: "",
        key: "actions",
        width: 200,
        render: (_, record) => (
            <Link
                href={record.url}
                className="flex items-center gap-2 text-[#2f855a]! hover:text-[#14532d]! hover:underline!"
            >
                <DownloadOutlined />
                <span>Tải xuống</span>
            </Link>
        ),
    },
    { title: "Tên tập tin", dataIndex: "displayName", key: "displayName" },
    { title: "Loại tập tin", dataIndex: "category", key: "category", width: 200 },
    { title: "Kiểu tập tin", dataIndex: "extension", key: "extension", width: 200 },
    { title: "Dung lượng", dataIndex: "size", key: "size", width: 200 },
    {
        title: "",
        key: "empty",
        width: 40,
    },
];

const DetailPageContent = ({ id }: { id: string }) => {
    const record = researchRecords.find((item) => item.id === id);
    const router = useRouter();
    const [showSummary, setShowSummary] = useState(true);
    const metaBlocks: { label: string; value: ReactNode }[] = [
        {
            label: "Năm đề tài",
            value: <span className="font-medium text-slate-800">{record?.year}</span>,
        },
        {
            label: "Cấp đề tài",
            value: <span>{record?.level}</span>,
        },
        {
            label: "Xếp loại đề tài",
            value: <span>{record?.classification}</span>,
        },
        {
            label: "Tiến độ",
            value: <span>{record?.progress}</span>,
        },
        {
            label: "Lĩnh vực",
            value: <span>{record?.field}</span>,
        },
        {
            label: "Chủ nhiệm đề tài",
            value: (
        <Link
          href={record?.ownerId ? `/nguoidung/${record.ownerId}` : "#"}
          className="text-[#2f855a]! hover:text-[#14532d]! hover:underline!"
        >
          {record?.owner}
        </Link>
            ),
        },
        {
            label: "Đơn vị thực hiện",
            value: <span>{record?.unit}</span>,
        },
        {
            label: "Ngày nghiệm thu",
            value: <span>25/12/2024</span>,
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


    return (
        <div className="min-h-screen bg-slate-100 pb-10">
            <AppHeader
                navItems={navItems}
                extra={
                    <div className="flex flex-col gap-2 relative px-8 pb-4">
                        <h1 className="text-lg font-bold text-[#387338]">Đề tài: {record?.title}</h1>
                        {showSummary ? (
                            <div className="w-full">
                                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                    {metaBlocks.map((block) => (
                                        <div key={block.label} className="flex items-center gap-2">  
                                            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                                {block.label}:
                                            </span>
                                            <span className="text-sm text-slate-700">{block.value}</span>
                                        </div>
                                    ))}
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
                <Collapse
                    defaultActiveKey={["summary", "members", "attachments"]}
                    items={[
                        {
                            key: "summary",
                            label: "Tóm tắt đề tài",
                            children: (
                                <p className="text-sm leading-6 text-slate-600">
                                    {detailData.summary}
                                </p>
                            ),
                        },
                        {
                            key: "members",
                            label: "Danh sách thành viên đề tài",
                            children: (
                                <Table<Member>
                                    columns={memberColumns}
                                    dataSource={detailData.members}
                                    pagination={false}
                                    rowKey="id"
                                    bordered={false}
                                    className="custom-table"
                                    size="small"
                                />
                            ),
                        },
                        {
                            key: "attachments",
                            label: "Danh sách tập tin đề tài",
                            children: (
                                <Table<Attachment>
                                    columns={attachmentColumns}
                                    dataSource={detailData.attachments}
                                    pagination={false}
                                    rowKey="id"
                                    bordered={false}
                                    className="custom-table"
                                />
                            ),
                        },
                    ]}
                />
            </div>
        </div>
    );
};

export default DetailPageContent;

