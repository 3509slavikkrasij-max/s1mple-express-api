let products = [
  {
    id: 1,
    name: "Ноутбук Dell XPS 13",
    description: "Потужний ультрабук",
    price: 45000,
    category: "electronics",
    inStock: true,
    quantity: 15,
    createdBy: 1,
    createdAt: "2024-01-05T09:00:00Z"
  },
  {
    id: 2,
    name: "iPhone 15",
    description: "Смартфон Apple",
    price: 55000,
    category: "electronics",
    inStock: true,
    quantity: 25,
    createdBy: 2,
    createdAt: "2024-01-06T10:30:00Z"
  }
];

const productModel = {
  getAll: (filters = {}) => {
    let data = [...products];

    if (filters.category)
      data = data.filter(p => p.category === filters.category);

    if (filters.inStock !== undefined)
      data = data.filter(p => p.inStock === (filters.inStock === 'true'));

    if (filters.search) {
      const s = filters.search.toLowerCase();
      data = data.filter(p =>
        p.name.toLowerCase().includes(s) ||
        p.description.toLowerCase().includes(s)
      );
    }

    if (filters.sort === "price_asc")
      data.sort((a, b) => a.price - b.price);

    if (filters.sort === "price_desc")
      data.sort((a, b) => b.price - a.price);

    const page = Number(filters.page) || 1;
    const limit = Number(filters.limit) || 10;
    const start = (page - 1) * limit;

    return {
      products: data.slice(start, start + limit),
      total: data.length,
      page,
      totalPages: Math.ceil(data.length / limit)
    };
  },

  findById: id =>
    products.find(p => p.id === Number(id)),

  create: data => {
    const id = Math.max(...products.map(p => p.id)) + 1;
    const product = { id, ...data, createdAt: new Date().toISOString() };
    products.push(product);
    return product;
  },

  update: (id, data) => {
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) return null;
    products[index] = { ...products[index], ...data };
    return products[index];
  },

  delete: id => {
    const index = products.findIndex(p => p.id === Number(id));
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  },

  getByUser: userId =>
    products.filter(p => p.createdBy === Number(userId))
};

module.exports = productModel;
