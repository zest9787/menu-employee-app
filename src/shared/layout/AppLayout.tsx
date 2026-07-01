import { Layout, Menu, Typography } from 'antd';
import { PropsWithChildren } from 'react';
import './AppLayout.css';

const { Header, Content } = Layout;

export function AppLayout({ children }: PropsWithChildren) {
  return (
    <Layout className="app-shell">
      <Header className="app-shell__header">
        <Typography.Title level={4} className="app-shell__brand">
          HR Operations
        </Typography.Title>
        <Menu
          mode="horizontal"
          selectedKeys={['employee']}
          items={[{ key: 'employee', label: '사원 관리' }]}
          className="app-shell__menu"
        />
      </Header>
      <Content className="app-shell__content">{children}</Content>
    </Layout>
  );
}
