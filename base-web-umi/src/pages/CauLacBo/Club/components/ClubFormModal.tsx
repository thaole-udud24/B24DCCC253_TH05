import { Modal, Form, Input, DatePicker, Switch } from 'antd';
import { useEffect } from 'react';
import dayjs from 'dayjs';
import type { IClub } from '@/types/caulacbo/club';

interface Props {
  visible: boolean; // ✅ đổi
  initialValues?: IClub;
  onCancel: () => void;
  onSubmit: (values: Partial<IClub>) => Promise<void>;
}

export default function ClubFormModal({ visible, initialValues, onCancel, onSubmit }: Props) {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        ...initialValues,
        foundedDate: initialValues?.foundedDate
          ? dayjs(initialValues.foundedDate)
          : undefined,
      });
    } else {
      form.resetFields();
    }
  }, [visible, initialValues]);

  return (
    <Modal
      visible={visible} // ✅ FIX
      title={initialValues ? 'Chỉnh sửa CLB' : 'Thêm mới CLB'}
      onCancel={onCancel}
      onOk={async () => {
        const values = await form.validateFields();
        await onSubmit({
          ...values,
          foundedDate: values.foundedDate?.format('YYYY-MM-DD'),
        });
      }}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Tên câu lạc bộ" rules={[{ required: true, message: 'Nhập tên CLB' }]}>
          <Input />
        </Form.Item>

        <Form.Item
          name="foundedDate"
          label="Ngày thành lập"
          rules={[{ required: true, message: 'Chọn ngày thành lập' }]}
        >
          <DatePicker style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item
          name="presidentName"
          label="Chủ nhiệm CLB"
          rules={[{ required: true, message: 'Nhập chủ nhiệm CLB' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item name="description" label="Mô tả">
          <Input.TextArea rows={4} />
        </Form.Item>

        <Form.Item name="isActive" label="Hoạt động" valuePropName="checked">
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  );
}