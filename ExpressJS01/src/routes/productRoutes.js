// src/routes/productRoutes.js
const express = require('express');
const router = express.Router();
const Product = require('../models/product');

// GET /products?category=Electronics&page=1&limit=8
router.get('/', async (req, res) => {
  try {
    const { category, page = 1, limit = 8 } = req.query;
    const offset = (page - 1) * limit;

    // Build where clause
    const whereClause = {};
    if (category && category !== 'All') {
      whereClause.category = category;
    }

    // Count tổng số sản phẩm
    const total = await Product.count({ where: whereClause });

    // Lấy danh sách sản phẩm phân trang
    const products = await Product.findAll({
      where: whereClause,
      offset: parseInt(offset),
      limit: parseInt(limit),
      order: [['createdAt', 'DESC']],
    });

    res.json({ products, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
