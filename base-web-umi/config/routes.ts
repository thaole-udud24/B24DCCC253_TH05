export default [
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

  ///////////////////////////////////
  // DEFAULT MENU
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

  ///////////////////////////////////
  // VAN BANG MODULE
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

  ///////////////////////////////////
  // OTHER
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

  // ⚠️ LUÔN ĐỂ 404 CUỐI CÙNG
  {
    component: './exception/404',
  },
];