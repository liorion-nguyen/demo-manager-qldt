export type UserProject = {
  id: string;
  title: string;
  year: number;
  level: string;
  classification: string;
  role: string;
  degree: string;
  academicRank: string;
  position: string;
  unit: string;
};

export type UserRecord = {
  id: string;
  name: string;
  position: string;
  unit: string;
  academicRank: string;
  degree: string;
  email: string;
  phone: string;
  projects: UserProject[];
};

export const userRecords: UserRecord[] = [
  {
    id: "user-1",
    name: "Vũ Thị Kim Dung",
    position: "Trưởng phòng",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "vtkd@sav.gov.vn",
    phone: "0968652659",
    projects: [
      {
        id: "1",
        title:
          "Tài chính xanh và vai trò của Kiểm toán nhà nước trong việc kiểm toán tài chính xanh góp phần thực hiện mục tiêu phát triển bền vững",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Trưởng phòng",
        unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
      },
    ],
  },
  {
    id: "user-2",
    name: "Vũ Thị Quỳnh Hương",
    position: "Thanh tra viên",
    unit: "Thanh tra Kiểm toán nhà nước",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "vttqh@sav.gov.vn",
    phone: "0912345678",
    projects: [
      {
        id: "2",
        title:
          "Giải pháp nâng cao tính liêm chính, đạo đức nghề nghiệp và trách nhiệm giải trình của kiểm toán viên nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Thanh tra viên",
        unit: "Thanh tra Kiểm toán nhà nước",
      },
    ],
  },
  {
    id: "user-3",
    name: "Nguyễn Viết Hưng",
    position: "Phó Vụ trưởng",
    unit: "Vụ Hợp tác quốc tế",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "nvh@sav.gov.vn",
    phone: "0913456789",
    projects: [
      {
        id: "3",
        title:
          "Kiểm toán ứng phó với rủi ro và thảm họa của cơ quan kiểm toán tối cao các nước ASEAN: Bài học kinh nghiệm cho Kiểm toán nhà nước Việt Nam",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Phó Vụ trưởng",
        unit: "Vụ Hợp tác quốc tế",
      },
    ],
  },
  {
    id: "user-4",
    name: "Nguyễn Mạnh Cường",
    position: "Giảng viên",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "nmc@sav.gov.vn",
    phone: "0987123456",
    projects: [
      {
        id: "4",
        title:
          "Giải pháp quản lý chất lượng đào tạo bồi dưỡng trong bối cảnh hội nhập quốc tế của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Giảng viên",
        unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
      },
    ],
  },
  {
    id: "user-5",
    name: "Đặng Văn Thanh",
    position: "Chuyên viên chính",
    unit: "Cơ quan Kiểm toán nhà nước",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dvt@sav.gov.vn",
    phone: "0901234567",
    projects: [
      {
        id: "5",
        title:
          "Nâng cao chất lượng và hiệu quả sử dụng kết quả kiểm toán nhà nước hỗ trợ hoạt động quản lý điều hành ngân sách nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên chính",
        unit: "Cơ quan Kiểm toán nhà nước",
      },
    ],
  },
  {
    id: "user-6",
    name: "Nguyễn Quán Hải",
    position: "Chuyên viên",
    unit: "Vụ Pháp chế",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "nqh@sav.gov.vn",
    phone: "0986234567",
    projects: [
      {
        id: "6",
        title:
          "Hoàn thiện các quy định về thực hiện kiểm toán và lập báo cáo kiểm toán đối với từng đối tượng thuộc phạm vi kiểm toán của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên",
        unit: "Vụ Pháp chế",
      },
    ],
  },
  {
    id: "user-7",
    name: "Đặng Thị Hoàng Liên",
    position: "Chuyên viên cao cấp",
    unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dthl@sav.gov.vn",
    phone: "0934567891",
    projects: [
      {
        id: "7",
        title:
          "Nâng cao hiệu quả áp dụng Hệ thống Chuẩn mực kiểm toán vào thực tiễn hoạt động kiểm toán của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên cao cấp",
        unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
      },
    ],
  },
  {
    id: "user-8",
    name: "Nguyễn Hữu Hiếu",
    position: "Giảng viên",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "nhh@sav.gov.vn",
    phone: "0978123564",
    projects: [
      {
        id: "8",
        title:
          "Nâng cao tính minh bạch và trách nhiệm giải trình trong khu vực công qua kết quả kiểm toán của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Giảng viên",
        unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
      },
    ],
  },
  {
    id: "user-9",
    name: "Đặng Văn Hải",
    position: "Chuyên viên",
    unit: "Vụ Pháp chế",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dvh@sav.gov.vn",
    phone: "0909876543",
    projects: [
      {
        id: "9",
        title:
          "Cơ sở lý luận và thực tiễn sửa đổi, bổ sung Luật Kiểm toán nhà nước trong điều kiện hội nhập quốc tế",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên",
        unit: "Vụ Pháp chế",
      },
    ],
  },
  {
    id: "user-10",
    name: "Lê Thế Sáu",
    position: "Kiểm toán viên",
    unit: "Kiểm toán nhà nước chuyên ngành VII",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "lts@sav.gov.vn",
    phone: "0911222333",
    projects: [
      {
        id: "10",
        title:
          "Lành mạnh hóa thị trường tài chính Việt Nam để phát triển bền vững và vai trò của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước chuyên ngành VII",
      },
    ],
  },
  {
    id: "user-11",
    name: "Nguyễn Tuấn Trung",
    position: "Chuyên viên",
    unit: "Vụ Tổng hợp",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "ntt@sav.gov.vn",
    phone: "0977345126",
    projects: [
      {
        id: "11",
        title:
          "Nghiên cứu những thuận lợi, bất cập trong hệ thống pháp luật về quản lý, sử dụng tài chính công",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên",
        unit: "Vụ Tổng hợp",
      },
    ],
  },
  {
    id: "user-12",
    name: "Trần Thị Hồng Ngọc",
    position: "Kiểm toán viên",
    unit: "Kiểm toán nhà nước chuyên ngành Ib",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "tthn@sav.gov.vn",
    phone: "0966234589",
    projects: [
      {
        id: "12",
        title:
          "Hoàn thiện công tác kiểm soát chất lượng kiểm toán trong lĩnh vực kiểm toán an ninh quốc phòng",
        year: 2024,
        level: "Đề tài cấp bộ",
        classification: "Chưa nghiệm thu",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước chuyên ngành Ib",
      },
    ],
  },
  {
    id: "user-13",
    name: "Vũ Thị Minh Thu",
    position: "Kiểm toán viên",
    unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "thuvtm@sav.gov.vn",
    phone: "0968652659",
    projects: [
      {
        id: "13",
        title: "Xây dựng hướng dẫn kiểm toán từ xa",
        year: 2024,
        level: "Đề tài cấp cơ sở",
        classification: "Khá",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên",
        unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
      },
    ],
  },
  {
    id: "user-14",
    name: "Đào Văn Huy",
    position: "Kiểm toán viên",
    unit: "Kiểm toán nhà nước khu vực II",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dvhuy@sav.gov.vn",
    phone: "0909988776",
    projects: [
      {
        id: "14",
        title:
          "Hoàn thiện nội dung kiểm toán việc quản lý, sử dụng nguồn vốn ngân sách nhà nước cho hoạt động khoa học và công nghệ",
        year: 2024,
        level: "Đề tài cấp cơ sở",
        classification: "Khá",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực II",
      },
    ],
  },
  {
    id: "user-15",
    name: "Dương Thùy Vân",
    position: "Kiểm toán viên chính",
    unit: "Kiểm toán nhà nước khu vực III",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dtv@sav.gov.vn",
    phone: "0934567812",
    projects: [
      {
        id: "15",
        title:
          "Giải pháp tổ chức thực hiện kiểm toán chi tiết các đơn vị cấp huyện thực hiện theo mô hình kiểm toán mới",
        year: 2024,
        level: "Đề tài cấp cơ sở",
        classification: "Xuất sắc",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên chính",
        unit: "Kiểm toán nhà nước khu vực III",
      },
    ],
  },
  {
    id: "user-16",
    name: "Đỗ Thị Lan Hương",
    position: "Chuyên viên",
    unit: "Vụ Pháp chế",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "dtlh@sav.gov.vn",
    phone: "0912765432",
    projects: [
      {
        id: "16",
        title:
          "Hoàn thiện quy định trong việc chuyển hồ sơ cho cơ quan điều tra từ kết quả kiểm toán của Kiểm toán nhà nước",
        year: 2024,
        level: "Đề tài cấp cơ sở",
        classification: "Khá",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Chuyên viên",
        unit: "Vụ Pháp chế",
      },
    ],
  },
  {
    id: "user-17",
    name: "Hà Thị Thanh Trúc",
    position: "Kiểm toán viên",
    unit: "Kiểm toán nhà nước khu vực V",
    academicRank: "-",
    degree: "Thạc sĩ",
    email: "httt@sav.gov.vn",
    phone: "0977234561",
    projects: [
      {
        id: "17",
        title:
          "Giải pháp hoàn thiện cơ chế, chính sách và tổ chức các quỹ tài chính ngoài ngân sách thông qua kết quả kiểm toán",
        year: 2024,
        level: "Đề tài cấp cơ sở",
        classification: "Khá",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "-",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực V",
      },
    ],
  },
  {
    id: "user-18",
    name: "Phạm Văn Học",
    position: "Kiểm toán viên",
    unit: "Kiểm toán nhà nước khu vực XII",
    academicRank: "Tiến sĩ",
    degree: "Thạc sĩ",
    email: "pvhoc@sav.gov.vn",
    phone: "0973123456",
    projects: [
      {
        id: "18",
        title: "Vai trò của Kiểm toán nhà nước trong kiểm soát quyền lực nhà nước",
        year: 2023,
        level: "Đề tài cấp bộ",
        classification: "Khá",
        role: "Chủ nhiệm",
        degree: "Thạc sĩ",
        academicRank: "Tiến sĩ",
        position: "Kiểm toán viên",
        unit: "Kiểm toán nhà nước khu vực XII",
      },
    ],
  },
];

