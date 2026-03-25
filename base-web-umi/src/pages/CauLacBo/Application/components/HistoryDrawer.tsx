import React from 'react';
import { Drawer, Empty, Timeline } from 'antd';
import type { IApplicationHistory } from '@/types/caulacbo/history';

interface Props {
  visible: boolean;
  onClose: () => void;
  data: IApplicationHistory[];
}

const HistoryDrawer: React.FC<Props> = ({ visible, onClose, data }) => {
  return (
    <Drawer visible={visible} onClose={onClose} title="Lịch sử thao tác" width={520}>
      {!data || data.length === 0 ? (
        <Empty description="Chưa có lịch sử thao tác" />
      ) : (
        <Timeline>
          {data.map((item) => (
            <Timeline.Item key={item.id}>
              <div>
                <strong>{item.actionType}</strong>
              </div>
              <div>Người thao tác: {item.actionBy}</div>
              <div>Thời gian: {item.actionAt}</div>
              {item.reason ? <div>Lý do: {item.reason}</div> : null}
              {item.note ? <div>Ghi chú: {item.note}</div> : null}
            </Timeline.Item>
          ))}
        </Timeline>
      )}
    </Drawer>
  );
};

export default HistoryDrawer;