
import { Tag } from 'antd';
import { Gender } from '@/types/caulacbo/enum';

type Props = {
  gender?: Gender;
};

const GenderTag = ({ gender }: Props) => {
  const map = {
    [Gender.MALE]: 'Nam',
    [Gender.FEMALE]: 'Nữ',
    [Gender.OTHER]: 'Khác',
  };

  return <Tag>{gender ? map[gender] : '-'}</Tag>;
};

export default GenderTag;