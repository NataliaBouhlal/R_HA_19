import { Card, Typography } from "antd";
import "./DataCard.less";

const { Text } = Typography;

function DataCard ({ data }) {
  if (!data) return null;

  return (
    <Card title="Введённые данные" className="data-card">
      <Text className="label">Имя:</Text>
      <p className="value">{data.name}</p>

      <Text className="label">Описание:</Text>
      <p className="value">{data.description}</p>
    </Card>
  );
};

export default DataCard;