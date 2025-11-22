"use client";

import { useState } from "react";
import { Card, Button } from "react-bootstrap";


export default function ProductCard({ product, onEdit, darkMode }) {
  const [alertOpen, setAlertOpen] = useState(false);

  if (!product) return null;

  return (
    <div
      style={{
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      className="card-wrapper"
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow =
          darkMode
            ? "0 8px 20px rgba(0,0,0,0.5)"
            : "0 8px 20px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >


      <Card
        className="h-100 shadow-sm rounded overflow-hidden"
        style={{
          backgroundColor: darkMode ? "#1f2937" : "#fff",
          color: darkMode ? "#fff" : "#000",
          border: darkMode ? "1px solid #374151" : "1px solid #e5e7eb",
          transition: "0.3s ease",
        }}
      >
        <div style={{ overflow: "hidden" }}>
          <Card.Img
            variant="top"
            src={product.thumbnail}
            style={{
              height: "200px",
              width: "100%",
              objectFit: "cover",
              transition: "transform 0.4s ease",
            }}
            className="product-img"
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        </div>

        <Card.Body className="d-flex flex-column">
          <Card.Title className="fw-bold">{product.title}</Card.Title>

          <Card.Text
            className="mb-2"
            style={{ opacity: 0.8, fontWeight: 500 }}
          >
            Price: ₹{product.price}
          </Card.Text>

          <Card.Text
            className="text-truncate"
            style={{ opacity: 0.7 }}
          >
            {product.description}
          </Card.Text>

          <Button
            onClick={() => {
              setAlertOpen(true);
              onEdit(product);
            }}
            className="mt-auto fw-bold"
            style={{
              backgroundColor: darkMode ? "#374151" : "#007bff",
              color: "#fff",
              borderRadius: "6px",
              padding: "10px 14px",
              border: "none",
              transition: "0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = 0.85;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = 1;
            }}
          >
            Edit
          </Button>
        </Card.Body>
      </Card>
    </div>
  );
}
