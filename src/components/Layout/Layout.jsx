import { Link, Outlet, useLocation } from 'react-router-dom';
import { Layout as AntLayout, Menu } from 'antd';
import cls from './Layout.module.scss';

const { Header, Content, Footer } = AntLayout;

export const Layout = () => {
  const location = useLocation();
  const menuItems = [
    {
      key: '/',
      label: (
        <Link to="/" className={cls.menuLink}>
          Главная
        </Link>
      ),
    },
    {
      key: '/about',
      label: (
        <Link to="/about" className={cls.menuLink}>
          О нас
        </Link>
      ),
    },
    {
      key: '/posts',
      label: (
        <Link to="/posts" className={cls.menuLink}>
          Посты
        </Link>
      ),
    },
  ];

  const getSelectedKey = () => {
    if (location.pathname.startsWith('/about')) {
      return ['/about'];
    }

    if (location.pathname.startsWith('/posts')) {
      return ['/posts'];
    }

    return ['/'];
  };

  return (
    <AntLayout className={cls.layout}>
      <Header className={cls.header}>
        <Menu
          mode="horizontal"
          items={menuItems}
          selectedKeys={getSelectedKey()}
          className={cls.menu}
        />
      </Header>

      <Content className={cls.content}>
        <div className={cls.container}>
          <Outlet />
        </div>
      </Content>

      <Footer className={cls.footer}>
        © 2026 Все права защищены.
      </Footer>
    </AntLayout>
  );
};