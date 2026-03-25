import React from 'react';
import { Tag } from 'antd';
import { Gender } from '@/types/caulacbo/enum';

interface Props {
  gender?: Gender;
}

const GenderTag: React.FC<Props> = ({ gender }) => {
  const map = {
    [Gender.MALE]: 'Nam',
    [Gender.FEMALE]: 'Nữ',
    [Gender.OTHER]: 'Khác',
  };

  return <Tag>{gender ? map[gender] : '-'}</Tag>;
};

export default GenderTag;