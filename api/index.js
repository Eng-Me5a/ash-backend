    const express = require("express");
    const cors = require("cors");
    const path = require("path"); // لا يزال مطلوبًا لـ __dirname ولكن ليس لـ express.static
    const connectDB = require('../db'); // المسار النسبي الصحيح
    const Product = require('../models/Product'); // المسار النسبي الصحيح
    require('dotenv').config(); // لضمان تحميل متغيرات البيئة في بيئة التطوير

    const app = express();

    // الاتصال بقاعدة البيانات
    connectDB();

    app.use(cors());
    app.use(express.json());

    // ملاحظة: Vercel لا يتعامل مع `express.static` بنفس الطريقة في Serverless Functions.
    // إذا كنت بحاجة لخدمة صور، فمن الأفضل استضافتها على خدمة تخزين سحابية (مثل Cloudinary, AWS S3)
    // أو استخدام Vercel's `public` directory للواجهة الأمامية.
    // app.use("/images", express.static(path.join(__dirname, "images")));

    // ✅ Endpoints لإدارة المنتجات بشكل عام
    // المسارات هنا ستكون مسبوقة بـ /api/ تلقائيًا بواسطة Vercel
    // لذا، /products/:category ستصبح /api/products/:category
    app.get("/products/:category", async (req, res) => {
      try {
        const products = await Product.find({ category: req.params.category });
        res.json(products);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    });

    app.post("/products", async (req, res) => {
      const { name, price, category, imageUrl } = req.body;
      try {
        const newProduct = new Product({
          name,
          price,
          category,
          imageUrl
        });
        const product = await newProduct.save();
        res.status(201).json(product);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    });

    app.delete("/products/:id", async (req, res) => {
      try {
        const product = await Product.findById(req.params.id);
        if (!product) {
          return res.status(404).json({ msg: 'Product not found' });
        }
        await product.deleteOne();
        res.sendStatus(204);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    });

    app.put("/products/:id", async (req, res) => {
      const { name, price, category, imageUrl } = req.body;
      try {
        let product = await Product.findById(req.params.id);
        if (!product) {
          return res.status(404).json({ msg: 'Product not found' });
        }

        product.name = name || product.name;
        product.price = price || product.price;
        product.category = category || product.category;
        product.imageUrl = imageUrl || product.imageUrl;

        await product.save();
        res.json(product);
      } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
      }
    });

    // تصدير التطبيق كـ Serverless Function
    module.exports = app;
    