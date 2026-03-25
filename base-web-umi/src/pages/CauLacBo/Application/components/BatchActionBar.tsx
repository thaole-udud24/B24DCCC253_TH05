import React from 'react';
import { Button, Space } from 'antd';

interface Props {
  count: number;
  onApprove: () => void;
  onReject: () => void;
  onClear: () => void;
}

const BatchActionBar: React.FC<Props> = ({ count, onApprove, onReject, onClear }) => {
  if (!count) return null;

  return (
    <Space style={{ marginBottom: 16 }}>
      <Button type="primary" onClick={onApprove}>
        Duyệt {count} đơn đã chọn
      </Button>
      <Button danger onClick={onReject}>
        Từ chối {count} đơn đã chọn
      </Button>
      <Button onClick={onClear}>Bỏ chọn</Button>
    </Space>
  );
};

export default BatchActionBar;