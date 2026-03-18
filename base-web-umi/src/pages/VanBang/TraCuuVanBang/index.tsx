import { useState } from 'react';
import { Card, Form, Input, Button, Row, Col, Table, message } from 'antd';
import { searchVanBang } from '@/services/VanBang/thongTinVanBang';
import { tangLuotTraCuu } from '@/services/VanBang/quyetDinh';

const Page = () => {
  const [form] = Form.useForm();
  const [data, setData] = useState<any[]>([]);

  const handleSearch = async () => {
    const values = await form.validateFields();

    // 🔥 check >= 2 field
    const filled = Object.values(values).filter((v) => v);
    if (filled.length < 2) {
      message.error('Phải nhập ít nhất 2 điều kiện');
      return;
    }

    const res = await searchVanBang(values);

    // 🔥 tăng lượt tra cứu
    res.forEach((item) => {
      tangLuotTraCuu(item.quyetDinhId);
    });

    setData(res);
  };

  return (
    <Card title="Tra cứu văn bằng">
      <Form form={form} layout="vertical">
        <Row gutter={16}>
          <Col span={6}>
            <Form.Item name="soHieuVanBang" label="Số hiệu">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="maSinhVien" label="MSV">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="hoTen" label="Họ tên">
              <Input />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="ngaySinh" label="Ngày sinh">
              <Input placeholder="YYYY-MM-DD" />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" onClick={handleSearch}>
          Tra cứu
        </Button>
      </Form>

      <Table
        style={{ marginTop: 20 }}
        rowKey="id"
        dataSource={data}
        columns={[
          { title: 'Số vào sổ', dataIndex: 'soVaoSo' },
          { title: 'Số hiệu', dataIndex: 'soHieuVanBang' },
          { title: 'MSV', dataIndex: 'maSinhVien' },
          { title: 'Họ tên', dataIndex: 'hoTen' },
        ]}
      />
    </Card>
  );
};

export default Page;