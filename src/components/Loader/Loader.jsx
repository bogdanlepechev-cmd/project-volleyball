import { Spin } from 'antd';
import cls from './Loader.module.scss';

export const Loader = () => {
  return (
    <div className={cls.loaderWrapper}>
      <Spin size="large" />
    </div>
  );
};