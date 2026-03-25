import { Form, Input, Modal } from 'antd';

interface Props {
  open: boolean;
  count: number;
  onCancel: () => void;
  onSubmit: (clubId: string) => Promise<void>;
}

export default function TransferClubModal({ open, count, onCancel, onSubmit }: Props) {
  const [form] = Form.useForm();

  return (
    <Modal
      visible={open}
      title={`Chuyển CLB cho ${count} thành viên`}
      onCancel={onCancel}
      destroyOnClose
      onOk={async () => {
        const values = await form.validateFields();
        await onSubmit(values.clubId);
      }}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="clubId" label="CLB muốn chuyển đến" rules={[{ required: true, message: 'Nhập CLB muốn chuyển đến' }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  );
}