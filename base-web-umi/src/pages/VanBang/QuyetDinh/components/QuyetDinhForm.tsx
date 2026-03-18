import { useEffect } from 'react';
import { DatePicker, Form, Input, Modal, Select } from 'antd';
import moment from 'moment';
import type { QuyetDinh, QuyetDinhFormValues, SoVanBang } from '@/types/vanbang';

type Props = {
  visible: boolean;
  loading?: boolean;
  initialValues?: QuyetDinh | null;
  soVanBangList: SoVanBang[];
  onCancel: () => void;
  onSubmit: (values: QuyetDinhFormValues) => Promise<void> | void;
};

type FormValues = {
  soQuyetDinh: string;
  ngayBanHanh: any;
  trichYeu: string;
  soVanBangId: string;
};

const QuyetDinhForm: React.FC<Props> = ({
  visible,
  loading = false,
  initialValues,
  soVanBangList,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm<FormValues>();

  useEffect(() => {
    if (visible) {
      if (initialValues) {
        form.setFieldsValue({
          soQuyetDinh: initialValues.soQuyetDinh,
          ngayBanHanh: initialValues.ngayBanHanh
            ? moment(initialValues.ngayBanHanh, 'YYYY-MM-DD')
            : undefined,
          trichYeu: initialValues.trichYeu,
          soVanBangId: initialValues.soVanBangId,
        });
      } else {
        form.resetFields();
      }
    }
  }, [visible, initialValues, form]);

  const handleOk = async () => {
    const values = await form.validateFields();

    await onSubmit({
      soQuyetDinh: values.soQuyetDinh,
      ngayBanHanh: values.ngayBanHanh.format('YYYY-MM-DD'),
      trichYeu: values.trichYeu || '',
      soVanBangId: values.soVanBangId,
    });
  };

  return (
    <Modal
      visible={visible}
      title={initialValues ? 'Chỉnh sửa quyết định' : 'Thêm mới quyết định'}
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
          name="soQuyetDinh"
          label="Số quyết định"
          rules={[
            { required: true, message: 'Số quyết định là bắt buộc' },
            { max: 255, message: 'Số quyết định không được vượt quá 255 ký tự' },
          ]}
        >
          <Input placeholder="Nhập số quyết định" />
        </Form.Item>

        <Form.Item
          name="ngayBanHanh"
          label="Ngày ban hành"
          rules={[{ required: true, message: 'Ngày ban hành là bắt buộc' }]}
        >
          <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
        </Form.Item>

        <Form.Item
          name="soVanBangId"
          label="Sổ văn bằng"
          rules={[{ required: true, message: 'Sổ văn bằng là bắt buộc' }]}
        >
          <Select
            placeholder="Chọn sổ văn bằng"
            options={soVanBangList.map((item) => ({
              label: `${item.tenSo} (${item.nam})`,
              value: item.id,
            }))}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>

        <Form.Item
          name="trichYeu"
          label="Trích yếu"
          rules={[{ max: 1000, message: 'Trích yếu không được vượt quá 1000 ký tự' }]}
        >
          <Input.TextArea rows={4} placeholder="Nhập trích yếu" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default QuyetDinhForm;