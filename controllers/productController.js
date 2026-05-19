import Product from '../models/Product.js';
import User from '../models/User.js';

 const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, owner } = req.body;
    const productData = { name, description, price, category };
    // If user is admin they can set owner, otherwise owner is the authenticated user
    productData.owner = req.user.role === 'admin' && owner ? owner : req.user.id;
    const product = await Product.create(productData);
    // add to user's products
    await User.findByIdAndUpdate(product.owner, { $push: { products: product._id } });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

 const getProducts = async (req, res) => {
  try {
    const { category } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (req.user.role !== 'admin') filter.owner = req.user.id;
    const products = await Product.find(filter).populate('category').populate('owner', 'username');
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

 const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('category').populate('owner', 'username');
    if (!product) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && product.owner._id.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

 const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && product.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'admin' && product.owner.toString() !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await product.deleteOne();
    await User.findByIdAndUpdate(product.owner, { $pull: { products: product._id } });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export { createProduct, getProduct, getProducts, updateProduct, deleteProduct };