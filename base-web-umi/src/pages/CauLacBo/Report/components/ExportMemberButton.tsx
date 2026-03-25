import { Button } from 'antd';
import { DownloadOutlined } from '@ant-design/icons';

export default function ExportMemberButton() {
  const handleExport = () => {
    console.log('Export file...');
    // 👉 sau này gắn API export Excel ở đây
  };

  return (
    <Button
      type="primary"
      icon={<DownloadOutlined />}
      onClick={handleExport}
    >
      Xuất danh sách
    </Button>
  );
}