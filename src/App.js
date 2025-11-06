import React from "react";
import { Card, Container, Button } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";
import "./App.css";

const firstName = "ghofran"; 

function App() {
  const handleBuy = () => {
    alert("🛒 Thank you for your interest!");
  };

  return (
    <div className="App">
      <Container className="d-flex flex-column align-items-center mt-5">
        <Card className="product-card">
          <Image />
          <Card.Body>
            <Name />
            <Price />
            <Description />
            <Button
              variant="primary"
              className="modern-button"
              onClick={handleBuy}
            >
              🛍️ Buy Now
            </Button>
          </Card.Body>
        </Card>

        <div className="mt-4 greeting">
          {firstName ? (
            <>
              <h3>Hello, {firstName} 👋</h3>
              <img
                src="https://cdn-icons-png.flaticon.com/512/4202/4202834.png"
                alt="hello"
                width="80"
              />
            </>
          ) : (
            <h3>Hello, there!</h3>
          )}
        </div>
      </Container>
    </div>
  );
}

export default App;
