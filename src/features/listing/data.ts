export type ResearchRecord = {
  id: string;
  title: string;
  year: number;
  owner: string;
  ownerId: string;
  level: "Đề tài cấp bộ" | "Đề tài cấp cơ sở" | "Đề tài cấp nhà nước";
  classification: "Xuất sắc" | "Khá" | "Đạt" | "Chưa nghiệm thu";
  progress:
    | "Chưa đủ sản phẩm"
    | "Đang triển khai nghiên cứu"
    | "Đã hoàn thành";
  field:
    | "Kiểm toán môi trường"
    | "Nghiên cứu cơ bản"
    | "Đào tạo, bồi dưỡng"
    | "Ngân sách nhà nước"
    | "Phương pháp chuyên môn nghiệp vụ"
    | "Công nghệ thông tin"
    | "An ninh quốc phòng"
    | "Khác";
  unit: string;
};

export const researchRecords: ResearchRecord[] = [
  {
    id: "1",
    title:
      "Tài chính xanh và vai trò của Kiểm toán nhà nước trong việc kiểm toán tài chính xanh góp phần thực hiện mục tiêu phát triển bền vững",
    year: 2024,
    owner: "Vũ Thị Kim Dung",
    ownerId: "user-1",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Chưa đủ sản phẩm",
    field: "Kiểm toán môi trường",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
  },
  {
    id: "2",
    title:
      "Giải pháp nâng cao tính liêm chính, đạo đức nghề nghiệp và trách nhiệm giải trình của kiểm toán viên nhà nước",
    year: 2024,
    owner: "Vũ Thị Quỳnh Hương",
    ownerId: "user-2",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Nghiên cứu cơ bản",
    unit: "Thanh tra Kiểm toán nhà nước",
  },
  {
    id: "3",
    title:
      "Kiểm toán ứng phó với rủi ro và thảm họa của cơ quan kiểm toán tối cao các nước ASEAN: Bài học kinh nghiệm cho Kiểm toán nhà nước Việt Nam",
    year: 2024,
    owner: "Nguyễn Viết Hưng",
    ownerId: "user-3",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Nghiên cứu cơ bản",
    unit: "Vụ Hợp tác quốc tế",
  },
  {
    id: "4",
    title:
      "Giải pháp quản lý chất lượng đào tạo bồi dưỡng trong bối cảnh hội nhập quốc tế của Kiểm toán nhà nước",
    year: 2024,
    owner: "Nguyễn Mạnh Cường",
    ownerId: "user-4",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Đào tạo, bồi dưỡng",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
  },
  {
    id: "5",
    title:
      "Nâng cao chất lượng và hiệu quả sử dụng kết quả kiểm toán nhà nước hỗ trợ hoạt động quản lý điều hành ngân sách nhà nước",
    year: 2024,
    owner: "Đặng Văn Thanh",
    ownerId: "user-5",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đã hoàn thành",
    field: "Ngân sách nhà nước",
    unit: "Khác",
  },
  {
    id: "6",
    title:
      "Hoàn thiện các quy định về thực hiện kiểm toán và lập báo cáo kiểm toán đối với từng đối tượng thuộc phạm vi kiểm toán của Kiểm toán nhà nước",
    year: 2024,
    owner: "Nguyễn Quán Hải",
    ownerId: "user-6",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Nghiên cứu cơ bản",
    unit: "Vụ Pháp chế",
  },
  {
    id: "7",
    title:
      "Nâng cao hiệu quả áp dụng Hệ thống Chuẩn mực kiểm toán vào thực tiễn hoạt động kiểm toán của Kiểm toán nhà nước",
    year: 2024,
    owner: "Đặng Thị Hoàng Liên",
    ownerId: "user-7",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Phương pháp chuyên môn nghiệp vụ",
    unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
  },
  {
    id: "8",
    title:
      "Nâng cao tính minh bạch và trách nhiệm giải trình trong khu vực công qua kết quả kiểm toán của Kiểm toán nhà nước",
    year: 2024,
    owner: "Nguyễn Hữu Hiếu",
    ownerId: "user-8",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Nghiên cứu cơ bản",
    unit: "Trường Đào tạo và bồi dưỡng nghiệp vụ kiểm toán",
  },
  {
    id: "9",
    title:
      "Cơ sở lý luận và thực tiễn sửa đổi, bổ sung Luật Kiểm toán nhà nước trong điều kiện hội nhập quốc tế",
    year: 2024,
    owner: "Đặng Văn Hải",
    ownerId: "user-9",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Chưa đủ sản phẩm",
    field: "Nghiên cứu cơ bản",
    unit: "Vụ Pháp chế",
  },
  {
    id: "10",
    title:
      "Lành mạnh hóa thị trường tài chính Việt Nam để phát triển bền vững và vai trò của Kiểm toán nhà nước",
    year: 2024,
    owner: "Lê Thế Sáu",
    ownerId: "user-10",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Ngân sách nhà nước",
    unit: "Kiểm toán nhà nước chuyên ngành VII",
  },
  {
    id: "11",
    title:
      "Nghiên cứu những thuận lợi, bất cập trong hệ thống pháp luật về quản lý, sử dụng tài chính công",
    year: 2024,
    owner: "Nguyễn Tuấn Trung",
    ownerId: "user-11",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đang triển khai nghiên cứu",
    field: "Nghiên cứu cơ bản",
    unit: "Vụ Tổng hợp",
  },
  {
    id: "12",
    title:
      "Hoàn thiện công tác kiểm soát chất lượng kiểm toán trong lĩnh vực kiểm toán an ninh quốc phòng",
    year: 2024,
    owner: "Trần Thị Hồng Ngọc",
    ownerId: "user-12",
    level: "Đề tài cấp bộ",
    classification: "Chưa nghiệm thu",
    progress: "Đã hoàn thành",
    field: "An ninh quốc phòng",
    unit: "Kiểm toán nhà nước chuyên ngành Ib",
  },
  {
    id: "13",
    title:
      "Xây dựng hướng dẫn kiểm toán từ xa trong Kiểm toán nhà nước Việt Nam",
    year: 2024,
    owner: "Vũ Thị Minh Thu",
    ownerId: "user-13",
    level: "Đề tài cấp cơ sở",
    classification: "Khá",
    progress: "Đã hoàn thành",
    field: "Phương pháp chuyên môn nghiệp vụ",
    unit: "Vụ Chế độ và Kiểm soát chất lượng kiểm toán",
  },
  {
    id: "14",
    title:
      "Hoàn thiện nội dung kiểm toán việc quản lý, sử dụng nguồn vốn ngân sách nhà nước cho hoạt động khoa học và công nghệ",
    year: 2024,
    owner: "Đào Văn Huy",
    ownerId: "user-14",
    level: "Đề tài cấp cơ sở",
    classification: "Khá",
    progress: "Đã hoàn thành",
    field: "Công nghệ thông tin",
    unit: "Kiểm toán nhà nước khu vực II",
  },
  {
    id: "15",
    title:
      "Giải pháp tổ chức thực hiện kiểm toán chi tiết các đơn vị cấp huyện thực hiện theo mô hình kiểm toán mới",
    year: 2024,
    owner: "Dương Thùy Vân",
    ownerId: "user-15",
    level: "Đề tài cấp cơ sở",
    classification: "Xuất sắc",
    progress: "Đã hoàn thành",
    field: "Ngân sách nhà nước",
    unit: "Kiểm toán nhà nước khu vực III",
  },
  {
    id: "16",
    title:
      "Hoàn thiện quy định trong việc chuyển hồ sơ cho cơ quan điều tra từ kết quả kiểm toán của Kiểm toán nhà nước",
    year: 2024,
    owner: "Đỗ Thị Lan Hương",
    ownerId: "user-16",
    level: "Đề tài cấp cơ sở",
    classification: "Khá",
    progress: "Đã hoàn thành",
    field: "Nghiên cứu cơ bản",
    unit: "Vụ Pháp chế",
  },
  {
    id: "17",
    title:
      "Giải pháp hoàn thiện cơ chế, chính sách và tổ chức các quỹ tài chính ngoài ngân sách thông qua kết quả kiểm toán",
    year: 2024,
    owner: "Hà Thị Thanh Trúc",
    ownerId: "user-17",
    level: "Đề tài cấp cơ sở",
    classification: "Khá",
    progress: "Đã hoàn thành",
    field: "Ngân sách nhà nước",
    unit: "Kiểm toán nhà nước khu vực V",
  },
  {
    id: "18",
    title:
      "Vai trò của Kiểm toán nhà nước trong kiểm soát quyền lực nhà nước",
    year: 2023,
    owner: "Phạm Văn Học",
    ownerId: "user-18",
    level: "Đề tài cấp bộ",
    classification: "Khá",
    progress: "Đã hoàn thành",
    field: "Nghiên cứu cơ bản",
    unit: "Kiểm toán nhà nước khu vực XII",
  },
];

