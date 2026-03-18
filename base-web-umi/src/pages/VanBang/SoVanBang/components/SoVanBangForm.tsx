import { useEffect } from 'react';
import { Form, Input, InputNumber, Modal } from 'antd';
import type { SoVanBang, SoVanBangFormValues } from '@/types/vanbang';

type Props = {
  visible: boolean;
  loading?: boolean;
  initialValues?: SoVanBang | null;
  onCancel: () => void;
  onSubmit: (values: SoVanBangFormValues) => Promise<void> | void;
};

const SoVanBangForm: React.FC<Props> = ({
  visible,
  loading = false,
  initialValues,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm<SoVanBangFormValues>();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue({
          nam: initialValues.nam,
          tenSo: initialValues.tenSo,
          moTa: initialValues.moTa,
        });
      } else {
        form.resetFields();
        form.setFieldsValue({
          nam: new Date().getFullYear(),
        });
      }
    }
  }, [visible, initialValues, form]);

  const handleOk = async () => {
    const values = await form.validateFields();
    await onSubmit(values);
  };

  return (
    <Modal
      visible={visible}
      title={initialValues ? 'Chỉnh sửa sổ văn bằng' : 'Thêm mới sổ văn bằng'}
      onCancel={onCancel}
      onOk={handleOk}
      confirmLoading={loading}
      destroyOnClose
      maskClosable={false}
      okText={initialValues ? 'Cập nhật' : 'Thêm mới'}
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Năm"
          name="nam"
          rules={[
            { required: true, message: 'Năm là bắt buộc' },
            {
              validator: async (_, value) => {
                if (value && (value < 1900 || value > 3000)) {
                  throw new Error('Năm không hợp lệ');
                }
              },
            },
          ]}
        >
          <InputNumber
            min={1900}
            max={3000}
            precision={0}
            style={{ width: '100%' }}
            placeholder="Nhập năm"
          />
        </Form.Item>

        <Form.Item
          label="Tên sổ"
          name="tenSo"
          rules={[
            { required: true, message: 'Tên sổ là bắt buộc' },
            { max: 255, message: 'Tên sổ không được vượt quá 255 ký tự' },
          ]}
        >
          <Input placeholder="Nhập tên sổ văn bằng" />
        </Form.Item>

        <Form.Item
          label="Mô tả"
          name="moTa"
          rules={[{ max: 1000, message: 'Mô tả không được vượt quá 1000 ký tự' }]}
        >
          <Input.TextArea
            placeholder="Nhập mô tả"
            rows={4}
            showCount
            maxLength={1000}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default SoVanBangForm;