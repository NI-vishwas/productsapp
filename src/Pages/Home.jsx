import React, { Component, useState, useEffect } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import Productstable from "../Components/ProductsTable";
import ProductModal from "../Components/ProductModal";
import "./styles.css";

import { Button, Container, Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { fetchAllProducts } from "../Services/ProductsService";

// const products = [
//   { id: 1, pname: "Apple", pdesc: "Kashmiri Apple", price: 120, quantity: 100 },
//   {
//     id: 2,
//     pname: "Banana",
//     pdesc: "Kashmiri Banana",
//     price: 120,
//     quantity: 100
//   },
//   {
//     id: 3,
//     pname: "Grapes",
//     pdesc: "Kashmiri Grapes",
//     price: 120,
//     quantity: 100
//   },
//   { id: 4, pname: "Mango", pdesc: "Kashmiri Mango", price: 120, quantity: 0 },
//   {
//     id: 5,
//     pname: "Jackfruit",
//     pdesc: "Kerala Jackruit",
//     price: 120,
//     quantity: 0
//   }
// ];

export default function Home() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleSelectedProduct = (product) => {
    setSelectedProduct(product);
    setShow(true);
  };

  useEffect(() => {
    // Fetch products from the product service
    fetchAllProducts()
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }, []);

  return (
    <Container className="container">
      <Row className="row">
        <Col xs={{ span: 4, offset: 8 }}>
          <Button variant="success" onClick={() => navigate("addProduct")}>
            Add Product
          </Button>
        </Col>
      </Row>
      <Row className="row">
        <Productstable
          products={products}
          onProductClick={handleSelectedProduct}
        />
        <ProductModal
          selectedProduct={selectedProduct}
          show={show}
          handleClose={handleClose}
        />
      </Row>
    </Container>
  );
}
