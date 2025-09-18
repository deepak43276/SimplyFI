import './App.css';
import { useEffect, useState } from 'react';
import { Row, Col, Card, Button, Modal, Form, Input, Space } from 'antd';

const USERS_API = 'https://jsonplaceholder.typicode.com/users';

function getAvatarUrl(username) {
  const safe = encodeURIComponent(username || 'user');
  // Updated to DiceBear v7 API to avoid outdated endpoint warning
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${safe}`;
}

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUserId, setEditingUserId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    let alive = true;
    setLoading(true);
    fetch(USERS_API)
      .then((r) => r.json())
      .then((data) => {
        if (!alive) return;
        setUsers(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  const columnsPerBreakpoint = { xs: 24, sm: 12, md: 8, lg: 6 };

  const handleEdit = (user) => {
    setEditingUserId(user.id);
    form.setFieldsValue({
      name: user.name,
      email: user.email,
      phone: user.phone,
      website: user.website,
      company: user.company?.name,
      street: user.address?.street,
      suite: user.address?.suite,
      city: user.address?.city,
      zipcode: user.address?.zipcode,
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    form
      .validateFields()
      .then((values) => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingUserId
              ? {
                  ...u,
                  name: values.name,
                  email: values.email,
                  phone: values.phone,
                  website: values.website,
                  company: { ...u.company, name: values.company },
                  address: {
                    ...u.address,
                    street: values.street,
                    suite: values.suite,
                    city: values.city,
                    zipcode: values.zipcode,
                  },
                }
              : u
          )
        );
        setIsModalOpen(false);
      })
      .catch(() => {});
  };

  return (
    <div className="container" style={{ padding: 24 }}>
      <h2 style={{ textAlign: 'center', marginBottom: 24 }}>User Profiles (Advanced)</h2>
      <Row gutter={[16, 16]}>
        {users.map((user) => (
          <Col key={user.id} {...columnsPerBreakpoint}>
            <Card
              loading={loading}
              cover={
                <img
                  alt={`${user.name} avatar`}
                  src={getAvatarUrl(user.username)}
                  style={{ height: 220, objectFit: 'contain', padding: 16 }}
                />
              }
              actions={[
                <Button type="link" onClick={() => handleEdit(user)} key="edit">
                  Edit
                </Button>,
                <Button type="link" danger key="delete" onClick={() => setUsers((p) => p.filter((u) => u.id !== user.id))}>
                  Delete
                </Button>,
              ]}
            >
              <Space direction="vertical" size={4} style={{ width: '100%' }}>
                <strong>{user.name}</strong>
                <span>Username: {user.username}</span>
                <span>Email: {user.email}</span>
                <span>Phone: {user.phone}</span>
                <span>Website: {user.website}</span>
                <span>
                  Address: {user.address?.street}, {user.address?.suite}, {user.address?.city} - {user.address?.zipcode}
                </span>
                <span>Company: {user.company?.name}</span>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title="Edit User"
        open={isModalOpen}
        onOk={handleSave}
        onCancel={() => setIsModalOpen(false)}
        okText="Save"
      >
        <Form layout="vertical" form={form}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="email" label="Email" rules={[{ type: 'email', required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Phone">
            <Input />
          </Form.Item>
          <Form.Item name="website" label="Website">
            <Input />
          </Form.Item>
          <Form.Item name="company" label="Company">
            <Input />
          </Form.Item>
          <Form.Item name="street" label="Street">
            <Input />
          </Form.Item>
          <Form.Item name="suite" label="Suite">
            <Input />
          </Form.Item>
          <Form.Item name="city" label="City">
            <Input />
          </Form.Item>
          <Form.Item name="zipcode" label="Zipcode">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default App;
