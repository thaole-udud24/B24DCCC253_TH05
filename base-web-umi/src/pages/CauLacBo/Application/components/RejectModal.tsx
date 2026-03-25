import React from 'react';
import { Form, Input, Modal } from 'antd';

interface Props {
  visible: boolean;
  title?: string;
  onCancel: () => void;
  onSubmit: (reason: string) => Promise<void>;
}

const RejectModal: React.FC<Props> = ({ visible, title, onCancel, onSubmit }) => {
  const [form] = Form.useForm();

  const handleOk = async () => {
    const values = await form.validateFields();
    await onSubmit(values.rejectReason);
    form.resetFields();
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      visible={visible}
      title={title || 'Từ chối đơn'}
      onCancel={handleCancel}
      destroyOnClose
      onOk={handleOk}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="rejectReason"
          label="Lý do từ chối"
          rules={[{ required: true, message: 'Vui lòng nhập lý do từ chối' }]}
        >
          <Input.TextArea rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default RejectModal;