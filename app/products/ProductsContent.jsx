"use client";

import { useState } from "react";
import Table from "react-bootstrap/Table";
import { Button, Modal, Form } from "react-bootstrap";
import { FaEdit } from "react-icons/fa";

export default function ProductsContent({ products, onProductUpdate, darkMode }) {
  const [showEdit, setShowEdit] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  const handleEditClick = (product) => {
    setEditProduct({ ...product });
    setShowEdit(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onProductUpdate(editProduct);
    setShowEdit(false);
  };

  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className={`products-page ${darkMode ? "dark" : ""}`}>
      {/* Products Table */}
      <Table
        responsive
        hover
        size="sm"
        className="custom-table"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>Thumbnail</th>
            <th>Title</th>
            <th>Price</th>
            <th>Edit</th>
          </tr>
        </thead>

        <tbody>
          {currentProducts.length > 0 ? (
            currentProducts.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>

                <td>
                  <img
                    src={p.thumbnail}
                    width="40"
                    height="40"
                    className="thumb-img"
                  />
                </td>

                <td>{p.title}</td>
                <td>${p.price}</td>

                <td>
                  <FaEdit
                    size={18}
                    color="#1c042eff"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleEditClick(p)}
                  />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="text-center py-3">
                Loading products...
              </td>
            </tr>
          )}
        </tbody>
      </Table>

     
      <div className="d-flex justify-content-between align-items-center mt-3">
        <Button
          style={{
            backgroundColor: "#1c042eff",
            borderColor: "#1c042eff",
            color: "#fff",
          }}
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Previous
        </Button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <Button
          style={{
            backgroundColor: "#1c042eff",
            borderColor: "#1c042eff",
            color: "#fff",
          }}
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </Button>
      </div>

    
      <Modal centered show={showEdit} onHide={() => setShowEdit(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Product</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {editProduct && (
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Title</Form.Label>
                <Form.Control
                  type="text"
                  value={editProduct.title}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, title: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Price</Form.Label>
                <Form.Control
                  type="number"
                  value={editProduct.price}
                  onChange={(e) =>
                    setEditProduct({ ...editProduct, price: e.target.value })
                  }
                />
              </Form.Group>

              <Button
                type="submit"
                className="w-100 update-btn"
              >
                Update Product
              </Button>
            </Form>
          )}
        </Modal.Body>
      </Modal>

     
      <style jsx>{`
        .products-page {
          padding: 20px;
          min-height: 80vh;
        }

        .custom-table {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
        }

        .custom-table thead th {
          background: #1c042eff;
          color: #ffffff;
          font-weight: 600;
          letter-spacing: 0.4px;
          font-size: 14px;
        }

        .custom-table tbody tr:hover {
          background: rgba(28, 4, 46, 0.07);
        }

        .thumb-img {
          border-radius: 6px;
          object-fit: cover;
          border: 1px solid #ddd;
          padding: 2px;
        }

        .update-btn {
          background-color: #1c042eff !important;
          border-color: #1c042eff !important;
          color: #fff !important;
        }
      `}</style>
    </div>
  );
}
