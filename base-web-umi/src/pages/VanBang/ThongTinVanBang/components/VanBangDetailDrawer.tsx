import { Descriptions, Drawer, Empty } from 'antd';

type BieuMauField = {
  id: string;
  label: string;
  dataType: 'STRING' | 'NUMBER' | 'DATE';
};

type Props = {
  visible: boolean;
  onClose: () => void;
  data: any;
  bieuMauList: BieuMauField[];
};

const VanBangDetailDrawer: React.FC<Props> = ({
  visible,
  onClose,
  data,
  bieuMauList,
}) => {
  const getLabel = (key: string) =>
    bieuMauList.find((item) => item.id === key)?.label || key;

  return (
    <Drawer
      visible={visible}
      onClose={onClose}
      title="Chi tiết văn bằng"
      width={520}
    >
      {!data ? (
        <Empty description="Không có dữ liệu" />
      ) : (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label="Số vào sổ">
            {data.soVaoSo}
          </Descriptions.Item>

          <Descriptions.Item label="Số hiệu văn bằng">
            {data.soHieuVanBang}
          </Descriptions.Item>

          <Descriptions.Item label="Mã sinh viên">
            {data.maSinhVien}
          </Descriptions.Item>

          <Descriptions.Item label="Họ tên">
            {data.hoTen}
          </Descriptions.Item>

          <Descriptions.Item label="Ngày sinh">
            {data.ngaySinh}
          </Descriptions.Item>

          {data.extraData &&
            Object.entries(data.extraData).map(([key, value]) => (
              <Descriptions.Item key={key} label={getLabel(key)}>
                {String(value ?? '')}
              </Descriptions.Item>
            ))}
        </Descriptions>
      )}
    </Drawer>
  );
};

export default VanBangDetailDrawer;