import { useEffect } from 'react';
import { DatePicker, Form, Input, Modal, Select } from 'antd';
import type { QuyetDinh, ThongTinVanBangFormValues } from '@/types/vanbang';

type BieuMauField = {
  id: string;
  label: string;
  dataType: 'STRING' | 'NUMBER' | 'DATE';
};

type Props = {
  visible: boolean;
  loading?: boolean;
  quyetDinhList: QuyetDinh[];
  bieuMauList: BieuMauField[];
  onCancel: () => void;
  onSubmit: (values: ThongTinVanBangFormValues & { extraData?: Record<string, any> }) => Promise<void> | void;
};

type FormValues = {
  quyetDinhId: string;
  soHieuVanBang: string;
  maSinhVien: string;
  hoTen: string;
  ngaySinh: any;
  extraData?: Record<string, any>;
};

const ThongTinVanBangForm: React.FC<Props> = ({
  visible,
  loading = false,
  quyetDinhList,
  bieuMauList,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm<FormValues>();

  useEffect(() => {
    if (visible) {
      form.resetFields();
    }
  }, [visible, form]);

  const handleOk = async () => {
    const values = await form.validateFields();

    const extraData: Record<string, any> = {};
    Object.entries(values.extraData || {}).forEach(([key, value]) => {
      if (value && typeof value === 'object' && typeof (value as any).format === 'function') {
        extraData[key] = (value as any).format('YYYY-MM-DD');
      } else {
        extraData[key] = value;
      }
    });

    await onSubmit({
      quyetDinhId: values.quyetDinhId,
      soHieuVanBang: values.soHieuVanBang,
      maSinhVien: values.maSinhVien,
      hoTen: values.hoTen,
      ngaySinh: values.ngaySinh.format('YYYY-MM-DD'),
      extraData,
    });
  };

  return (
    <Modal
      visible={visible}
      title="Thêm văn bằng"
      onCancel={onCancel}
      onOk={handleOk}
      confirmLoading={loading}
      destroyOnClose
      maskClosable={false}
      okText="Thêm mới"
      cancelText="Hủy"
      width={720}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="quyetDinhId"
          label="Quyết định"
          rules={[{ required: true, message: 'Quyết định là bắt buộc' }]}
        >
          <Select
            placeholder="Chọn quyết định"
            options={quyetDinhList.map((q) => ({
              label: q.soQuyetDinh,
              value: q.id,
            }))}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>

        <Form.Item
          name="soHieuVanBang"
          label="Số hiệu văn bằng"
          rules={[{ required: true, message: 'Số hiệu văn bằng là bắt buộc' }]}
        >
          <Input placeholder="Nhập số hiệu văn bằng" />
        </Form.Item>

        <Form.Item
          name="maSinhVien"
          label="Mã sinh viên"
          rules={[{ required: true, message: 'Mã sinh viên là bắt buộc' }]}
        >
          <Input placeholder="Nhập mã sinh viên" />
        </Form.Item>

        <Form.Item
          name="hoTen"
          label="Họ tên"
          rules={[{ required: true, message: 'Họ tên là bắt buộc' }]}
        >
          <Input placeholder="Nhập họ tên" />
        </Form.Item>

        <Form.Item
          name="ngaySinh"
          label="Ngày sinh"
          rules={[{ required: true, message: 'Ngày sinh là bắt buộc' }]}
        >
          <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
        </Form.Item>

        {bieuMauList.map((field) => (
          <Form.Item
            key={field.id}
            name={['extraData', field.id]}
            label={field.label}
          >
            {field.dataType === 'STRING' && <Input placeholder={`Nhập ${field.label.toLowerCase()}`} />}
            {field.dataType === 'NUMBER' && <Input type="number" placeholder={`Nhập ${field.label.toLowerCase()}`} />}
            {field.dataType === 'DATE' && <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />}
          </Form.Item>
        ))}
      </Form>
    </Modal>
  );
};

export default ThongTinVanBangForm;