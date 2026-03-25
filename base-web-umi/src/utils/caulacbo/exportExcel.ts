import * as XLSX from 'xlsx';
import type { IMember } from '@/types/caulacbo/member';

export function exportMemberListToExcel(data: IMember[], clubName = 'club') {
  const rows = data.map((item, index) => ({
    STT: index + 1,
    'Họ tên': item.fullName,
    Email: item.email,
    'Số điện thoại': item.phone,
    'Giới tính': item.gender,
    'Địa chỉ': item.address,
    'Sở trường': item.talent,
    'Câu lạc bộ': item.clubName,
    'Ngày duyệt': item.approvedAt,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Members');
  XLSX.writeFile(workbook, `danh-sach-thanh-vien-${clubName}.xlsx`);
}