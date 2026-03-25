export default [
  // ================= USER =================
  {
    path: '/user',
    layout: false,
    routes: [
      {
        path: '/user/login',
        layout: false,
        name: 'login',
        component: './user/Login',
      },
      {
        path: '/user',
        redirect: '/user/login',
      },
    ],
  },

  // ================= DASHBOARD =================
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: './TrangChu',
    icon: 'HomeOutlined',
  },

  {
    path: '/gioi-thieu',
    name: 'About',
    component: './TienIch/GioiThieu',
    hideInMenu: true,
  },

  {
    path: '/random-user',
    name: 'RandomUser',
    component: './RandomUser',
    icon: 'ArrowsAltOutlined',
  },

  // ================= VAN BANG =================
  {
    path: '/van-bang',
    name: 'Văn bằng chứng chỉ',
    icon: 'ProfileOutlined',
    routes: [
      {
        path: '/van-bang',
        redirect: '/van-bang/dashboard',
      },
      {
        path: '/van-bang/dashboard',
        name: 'Trang chủ',
        component: './VanBang/Dashboard',
      },
      {
        path: '/van-bang/so-van-bang',
        name: 'Sổ văn bằng',
        component: './VanBang/SoVanBang',
      },
      {
        path: '/van-bang/quyet-dinh',
        name: 'Quyết định tốt nghiệp',
        component: './VanBang/QuyetDinh',
      },
      {
        path: '/van-bang/bieu-mau',
        name: 'Biểu mẫu',
        component: './VanBang/BieuMauThongTinVanBang',
      },
      {
        path: '/van-bang/thong-tin',
        name: 'Thông tin văn bằng',
        component: './VanBang/ThongTinVanBang',
      },
      {
        path: '/van-bang/tra-cuu',
        name: 'Tra cứu',
        component: './VanBang/TraCuuVanBang',
      },
    ],
  },

  // ================= CAU LAC BO =================
  {
    path: '/caulacbo',
    name: 'Câu lạc bộ',
    icon: 'TeamOutlined',
    routes: [
      {
        path: '/caulacbo',
        redirect: '/caulacbo/club',
      },
      {
        path: '/caulacbo/club',
        component: './CauLacBo/Club',
        name: 'Danh sách CLB',
      },
      {
        path: '/caulacbo/application',
        component: './CauLacBo/Application',
        name: 'Đơn đăng ký',
      },
      {
        path: '/caulacbo/member',
        component: './CauLacBo/Member',
        name: 'Thành viên',
      },
      {
        path: '/caulacbo/report',
        component: './CauLacBo/Report',
        name: 'Báo cáo',
      },
    ],
  },

  // ================= NOTIFICATION =================
  {
    path: '/notification',
    routes: [
      {
        path: '/notification/subscribe',
        component: './ThongBao/Subscribe',
      },
      {
        path: '/notification/check',
        component: './ThongBao/Check',
      },
    ],
    layout: false,
    hideInMenu: true,
  },

  // ================= EXCEPTION =================
  {
    path: '/403',
    component: './exception/403/403Page',
    layout: false,
  },
  {
    path: '/hold-on',
    component: './exception/DangCapNhat',
    layout: false,
  },

  // ⚠️ LUÔN ĐỂ 404 CUỐI
  {
    component: './exception/404',
  },
];