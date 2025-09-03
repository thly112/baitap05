import { useEffect, useState } from "react";
import { Row, Col, Card, Pagination, Spin, Select, message } from "antd";
import { getProducts } from "../api/productApi";
import type { Product } from "../api/productApi";


const { Option } = Select;

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(["All", "Category A", "Category b", "Category C", "Category D"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [limit] = useState(8);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async (page: number, category: string) => {
    try {
      setLoading(true);
      const res = await getProducts(page, limit, category);
      setProducts(res.products);
      setTotal(res.total);
    } catch (err) {
      console.error(err);
      message.error("Không tải được sản phẩm");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(page, selectedCategory);
  }, [page, selectedCategory]);

  return (
    <div style={{ padding: 24, width: "100%" }}>
      <h1>Danh sách sản phẩm</h1>

      <Select
        style={{ width: 200, marginBottom: 20 }}
        value={selectedCategory}
        onChange={(val) => {
          setSelectedCategory(val);
          setPage(1); // reset page khi đổi category
        }}
      >
        {categories.map((c) => (
          <Option key={c} value={c}>
            {c}
          </Option>
        ))}
      </Select>

      {loading ? (
        <Spin tip="Đang tải sản phẩm..." />
      ) : products.length === 0 ? (
        <p>Không có sản phẩm nào</p>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {products.map((p) => (
              <Col key={p.id} xs={24} sm={12} md={8} lg={6}>
                <Card title={p.name} bordered>
                  <p>Danh mục: {p.category}</p>
                  <p>Giá: ${p.price}</p>
                  <p>Còn lại: {p.stock}</p>
                </Card>
              </Col>
            ))}
          </Row>

          <div style={{ textAlign: "center", marginTop: 20 }}>
            <Pagination
              current={page}
              pageSize={limit}
              total={total}
              onChange={(p) => setPage(p)}
              showSizeChanger={false}
            />
          </div>
        </>
      )}
    </div>
  );
}
