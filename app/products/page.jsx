"use client";

import { useEffect, useState } from "react";
import ProductsContent from "./ProductsContent";
import ProductCard from "../components/ProductCard";
import UpdateProductModal from "../components/UpdateProductModal";
import DashboardLayout from "../dashboard/layout";
import { getRole } from "./utils/roles";
import { Button } from "react-bootstrap";
import AddProductPage from "../add-product/page";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [role, setRole] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  
  useEffect(() => {
    setRole(getRole());
  }, []);

 
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products");
        if (!res.ok) throw new Error(`Status: ${res.status}`);
        const data = await res.json();
        setProducts(data.products);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);


  const handleEdit = (product) => {
    setSelectedProduct(product);
    setShowEditModal(true);
  };

  
  const handleUpdate = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    setShowEditModal(false);
  };

  
  const handleTableUpdate = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
  };

 
  const handleAddNewProduct = (createdProduct) => {
    setProducts((prev) => [createdProduct, ...prev]);
    setShowAddModal(false);
  };

 
  if (role === "manager") {
    return (
      <DashboardLayout title="Products Dashboard" darkMode={darkMode}>
        <div className="text-end mb-3">
          <Button
            style={{ backgroundColor: "#1c042eff", borderColor: "#1c042eff" }}
            onClick={() => setShowAddModal(true)}
          >
            + Add Product
          </Button>
        </div>

        <ProductsContent
          products={products}
          onProductUpdate={handleTableUpdate}
          darkMode={darkMode}
        />

        {/* Edit Modal */}
        {selectedProduct && (
          <UpdateProductModal
            show={showEditModal}
            onHide={() => setShowEditModal(false)}
            product={selectedProduct}
            onSubmit={handleUpdate}
            darkMode={darkMode}
          />
        )}

        {/* Add Modal */}
        {showAddModal && (
          <AddProductPage
            onAdd={handleAddNewProduct}
            onClose={() => setShowAddModal(false)}
          />
        )}
      </DashboardLayout>
    );
  }

 
  return (
    <div className={darkMode ? "dark-mode" : ""} style={{ minHeight: "100vh" }}>
      
    
      <nav
        className="d-flex justify-content-between align-items-center p-3 flex-wrap"
        style={{
          backgroundColor: darkMode ? "#fff" : "#1c042eff",
          color: darkMode ? "#fff" : "#000",
        }}
      >
        <h4 className="shop-title m-0">My Shop</h4>

      
        <div className="search-container mx-auto my-2">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="d-flex">
          <Button
            size="sm"
            className="me-2"
            style={{ backgroundColor: "#1c042eff", borderColor: "#1c042eff" }}
            onClick={() => setShowAddModal(true)}
          >
            + Add Product
          </Button>

          <Button size="sm" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </Button>
        </div>
      </nav>

      
      <div className="container py-4">
        <div className="row g-4 mt-3">
          {products
            .filter((p) =>
              p.title.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .map((p) => (
              <div key={p.id} className="col-12 col-md-6 col-lg-4">
                <ProductCard product={p} onEdit={handleEdit} darkMode={darkMode} />
              </div>
            ))}
        </div>
      </div>

      
      {selectedProduct && (
        <UpdateProductModal
          show={showEditModal}
          onHide={() => setShowEditModal(false)}
          product={selectedProduct}
          onSubmit={handleUpdate}
          darkMode={darkMode}
        />
      )}

      
      {showAddModal && (
        <AddProductPage
          onAdd={handleAddNewProduct}
          onClose={() => setShowAddModal(false)}
        />
      )}

     
      <style jsx>{`
        .dark-mode {
          background-color: #111827;
          color: white;
        }

        .dark-mode .card {
          background-color: #1f2937;
          color: white;
        }

        .shop-title {
          color: #f9f7fbff;
          font-weight: 700;
        }
        .dark-mode .shop-title {
          color: #1c042eff;
          font-weight: 700;
        }

        /* SEARCH BAR */
        .search-container {
          flex: 1;
          max-width: 420px;
        }

        .search-box {
          position: relative;
          width: 100%;
        }

        .search-box input {
          width: 100%;
          padding: 8px 12px 8px 35px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
        }

        .search-icon {
          position: absolute;
          top: 50%;
          left: 10px;
          font-size: 16px;
          transform: translateY(-50%);
          opacity: 0.6;
        }

        .dark-mode .search-box input {
          background-color: #1f2937;
          border-color: #374151;
          color: white;
        }

        .dark-mode .search-icon {
          color: white;
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}
