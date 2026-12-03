
import { useState, useEffect } from "react";
import "./Search.css";
import axios from "axios"

function Search() {
    const [products, setProducts] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        type: "",
        quantity: "",
        description: ""
    });
    const limit = 5;

    const fetchProduct = async () => {
    try {
        setLoading(true);

        const response = await axios.get(
            `http://localhost:3000/products?page=${page}&limit=${limit}`
        );

        setProducts(response.data.products);
        setTotalPages(response.data.totalPages);

    } catch (error) {
        console.log(error);
    } finally {
        setLoading(false);
    }
};
    useEffect(() => {
        fetchProduct();
    }, [page]);


  const handleDelete = async (id) => {
    try {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        const response = await axios.delete(
            `http://localhost:3000/${id}`
        );

        alert(response.data.message);

        if (products.length === 1 && page > 1) {
            setPage(page - 1);
        } else {
            fetchProduct();
        }

    } catch (error) {
        console.log("Delete Error:", error);
        alert(error.response?.data?.message || error.message);
    }
};
    const handleChange = (e) => {
        const { name:namee, value } = e.target;

        setNewProduct({
            ...newProduct,
            [namee]: value
        });
    };
    const handleAddProduct = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:3000/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    ...newProduct,
                    price: Number(newProduct.price),
                    quantity: Number(newProduct.quantity)
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            alert("Product added successfully!");

            setNewProduct({
                name: "",
                price: "",
                type: "",
                quantity: "",
                description: ""
            });

            setPage(1);
            fetchProduct();

        } catch (error) {
            console.log("Add Product Error:", error);
            alert(error.message);
        }
    };

    return (
        <div className="shop-container">

            <header className="shop-header">
                <h1>Our Products</h1>
                <p>Discover amazing products at great prices.</p>
            </header>
            <form className="add-product-form" onSubmit={handleAddProduct}>
                <h2>Add New Product</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={newProduct.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={newProduct.price}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <input
                    type="text"
                    name="type"
                    placeholder="Product Type"
                    value={newProduct.type}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    value={newProduct.quantity}
                    onChange={handleChange}
                    min="0"
                    required
                />

                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={newProduct.description}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    + Add Product
                </button>
            </form>

            <div className="product-grid">

                {loading ? (
                    <p className="loading">Loading products...</p>
                ) : products.length > 0 ? (

                    products.map((item) => (
                        <div className="product-card" key={item._id}>

                            <div className="product-icon">
                                <span>🛍️</span>
                            </div>

                            <div className="product-info">
                                <span className="product-type">
                                    {item.type}
                                </span>

                                <h2>{item.name}</h2>

                                <p className="product-description">
                                    {item.description}
                                </p>

                                <div className="product-bottom">
                                    <h3>Rs. {item.price}</h3>

                                    <span className="quantity">
                                        Stock: {item.quantity}
                                    </span>
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={() => handleDelete(item._id)}
                                >
                                    🗑 Delete
                                </button>
                            </div>

                        </div>
                    ))

                ) : (
                    <p className="no-products">No products found.</p>
                )}

            </div>

            <div className="pagination">

                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1 || loading}
                >
                    ← Previous
                </button>

                <span>
                    Page <strong>{page}</strong> of {totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page >= totalPages || loading}
                >
                    Next →
                </button>

            </div>

        </div>
    );
}

export default Search;
