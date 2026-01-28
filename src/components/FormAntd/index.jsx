import { useState } from "react";
import { Form, Input, Button, Typography } from "antd";
import DataCard from "../DataCard/index";
import "./FormAntd.less";

const { Title } = Typography;

const FormAntd = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    setSubmittedData(formData);
  };

  return (
  
    <div className="page-container">
      <div className="content">
        {/* Форма */}
        <Form
          layout="vertical"
          onFinish={handleSubmit}
          className="block"
        >
          <Title level={3}>Форма</Title>

          <Form.Item label="Имя">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Item>

          <Form.Item label="Описание">
            <Input.TextArea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
            />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            Отправить
          </Button>
        </Form>

        {/* Карточка */}
        <div className="block">
          <DataCard data={submittedData} />
        </div>
      </div>
    </div>
  );
};

export default FormAntd;