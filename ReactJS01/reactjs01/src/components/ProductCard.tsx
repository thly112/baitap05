import { Card } from "antd";
import type { Product } from "../api/productApi";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <Card title={product.name} bordered>
      <p>Danh mục: {product.category}</p>
      <p>Giá: ${product.price}</p>
      <p>Còn lại: {product.stock}</p>
    </Card>
  );
}
