import { Input, Select, Space } from 'antd';
import { useState } from 'react';

const { Option } = Select;

type Props = {
  onSearch?: (values: { keyword?: string; isActive?: boolean }) => void;
};

export default function ClubFilter({ onSearch }: Props) {
  const [keyword, setKeyword] = useState<string>();
  const [isActive, setIsActive] = useState<boolean | undefined>();

  const handleSearch = (value: string) => {
    setKeyword(value);
    onSearch?.({
      keyword: value,
      isActive,
    });
  };

  const handleStatusChange = (value: any) => {
    const status = value === 'all' ? undefined : value === 'active';
    setIsActive(status);

    onSearch?.({
      keyword,
      isActive: status,
    });
  };

  return (
    <Space style={{ marginBottom: 16 }}>
      <Input.Search
        placeholder="Tìm tên CLB..."
        allowClear
        onSearch={handleSearch}
        style={{ width: 250 }}
      />

      <Select
        placeholder="Trạng thái"
        style={{ width: 150 }}
        onChange={handleStatusChange}
        defaultValue="all"
      >
        <Option value="all">Tất cả</Option>
        <Option value="active">Đang hoạt động</Option>
        <Option value="inactive">Ngừng hoạt động</Option>
      </Select>
    </Space>
  );
}