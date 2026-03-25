import React, { useEffect } from 'react';
import { Form, Input, Modal, Select } from 'antd';
import type { IApplication } from '@/types/caulacbo/application';
import { Gender } from '@/types/caulacbo/enum';

interface Props {
  visible: boolean;
  initialValues?: IApplication;
  onCancel: () => void;
  onSubmit: (values: Partial<IApplication>) => Promise<void>;
}

const ApplicationFormModal: React.FC<Props> = ({
  visible,
  initialValues,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (visible) {
      form.setFieldsValue(initialValues || { gender: Gender.MALE });
    } else {
      form.resetFields();
    }
  }, [visible, initialValues, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    await onSubmit(values);
    form.resetFields();
  };

  return (
    <Modal
      visible={visible}
      title={initialValues ? 'Chỉnh sửa đơn đăng ký' : 'Thêm mới đơn đăng ký'}
      onCancel={onCancel}
      onOk={handleOk}
      width={720}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="fullName"
          label="Họ tên"
          rules={[{ required: true, message: 'Nhập họ tên' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Nhập email' },
            { type: 'email', message: 'Email không hợp lệ' },
          ]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="phone"
          label="Số điện thoại"
          rules={[{ required: true, message: 'Nhập số điện thoại' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="gender"
          label="Giới tính"
          rules={[{ required: true, message: 'Chọn giới tính' }]}
        >
          <Select>
            <Select.Option value={Gender.MALE}>Nam</Select.Option>
            <Select.Option value={Gender.FEMALE}>Nữ</Select.Option>
            <Select.Option value={Gender.OTHER}>Khác</Select.Option>
          </Select>
        </Form.Item>

        <Form.Item name="address" label="Địa chỉ">
          <Input />
        </Form.Item>

        <Form.Item name="talent" label="Sở trường">
          <Input />
        </Form.Item>

        <Form.Item
          name="clubId"
          label="Câu lạc bộ"
          rules={[{ required: true, message: 'Nhập mã CLB hoặc thay bằng ClubSelect' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          name="reason"
          label="Lý do đăng ký"
          rules={[{ required: true, message: 'Nhập lý do đăng ký' }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default ApplicationFormModal;