import { useEffect, useState } from 'react';
import { Button, Card, Form, Input, message, Modal, Select, Space, Table } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useModel } from 'umi';

const BieuMauPage = () => {
  const { list, loading, fetch, create, remove } = useModel('vanbang.bieuMau');
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    fetch();
  }, []);

  return (
    <Card
      title="Biểu mẫu thông tin văn bằng"
      extra={
        <Space>
          <Button icon={<ReloadOutlined />} onClick={() => fetch()}>
            Tải lại
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setVisible(true)}>
            Thêm mới
          </Button>
        </Space>
      }
    >
      <Table
        rowKey="id"
        loading={loading}
        dataSource={list}
        columns={[
          { title: 'Tên trường', dataIndex: 'label' },
          { title: 'Kiểu dữ liệu', dataIndex: 'dataType' },
          {
            title: 'Thao tác',
            render: (_: any, record: any) => (
              <Button
                danger
                onClick={async () => {
                  await remove(record.id);
                  message.success('Xóa trường thành công');
                }}
              >
                Xóa
              </Button>
            ),
          },
        ]}
      />

      <Modal
        visible={visible}
        title="Thêm trường cấu hình"
        onCancel={() => setVisible(false)}
        onOk={async () => {
          try {
            const values = await form.validateFields();
            await create(values);
            message.success('Thêm trường thành công');
            setVisible(false);
            form.resetFields();
          } catch (error) {}
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="label" label="Tên trường" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="dataType" label="Kiểu dữ liệu" rules={[{ required: true }]}>
            <Select
              options={[
                { label: 'Chuỗi', value: 'STRING' },
                { label: 'Số', value: 'NUMBER' },
                { label: 'Ngày', value: 'DATE' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};

export default BieuMauPage;