// src/api/productApi.ts
import request from "./request"; // axios instance

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
}

// Lấy sản phẩm theo category và phân trang
export const getProducts = async (
  page: number,
  limit: number,
  category?: string
): Promise<{ products: Product[]; total: number }> => {
  const res = await request.get("/products", {
    params: {
      page,
      limit,
      category: category === "All" ? "" : category,
    },
  });
  return {
    products: res.data.products || [],
    total: res.data.total || 0,
  };
};
