import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card, Badge, Button, Container } from "react-bootstrap";
import Price from "./price";
import Description from "./description";
import Image from "./image";
import Name from "./name";
import "./App.css";

const firstName = "Alex";

function App() {
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!";

  return (
    <div className="app-background">
      <Container className="d-flex flex-column align-items-center py-5">
        <h1 className="shop-title">✨ My Awesome Shop ✨</h1>
        <p className="shop-subtitle">
          Checkpoint: React Components & JSX with react-bootstrap
        </p>
        <Card
          className="product-card shadow-lg"
          style={{ width: "22rem" }}
        >
          <div className="image-wrapper">
            <Image />
            <Badge bg="warning" text="dark" className="discount-badge">
              -20% TODAY
            </Badge>
          </div>
          <Card.Body className="text-center">
            <Badge bg="info" className="mb-2">
              BEST SELLER
            </Badge>
            <Name />
            <Price />
            <Description />
            <Button variant="primary" className="buy-btn w-100">
              🛒 Add to Cart
            </Button>
          </Card.Body>
        </Card>

        <h3 className="greeting mt-4">{greeting}</h3>

        {firstName && (
          <div className="text-center mt-3">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29332?auto=format&fit=crop&w=200&q=80"
              alt="Welcome"
              className="welcome-avatar"
            />
            <p className="welcome-text">
              Welcome {firstName}! Thanks for visiting our shop
            </p>
          </div>
        )}
      </Container>
    </div>
  );
}

export default App;
