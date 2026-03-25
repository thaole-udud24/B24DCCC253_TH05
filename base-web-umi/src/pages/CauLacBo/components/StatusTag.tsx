import React from 'react';
import { Tag } from 'antd';
import { ApplicationStatus } from '@/types/caulacbo/enum';

interface Props {
  status?: ApplicationStatus;
}

const colorMap = {
  [ApplicationStatus.PENDING]: 'gold',
  [ApplicationStatus.APPROVED]: 'green',
  [ApplicationStatus.REJECTED]: 'red',
};

const labelMap = {
  [ApplicationStatus.PENDING]: 'Pending',
  [ApplicationStatus.APPROVED]: 'Approved',
  [ApplicationStatus.REJECTED]: 'Rejected',
};

const StatusTag: React.FC<Props> = ({ status }) => {
  if (!status) return <Tag>-</Tag>;

  return <Tag color={colorMap[status]}>{labelMap[status]}</Tag>;
};

export default StatusTag;