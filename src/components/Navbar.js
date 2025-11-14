import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";

const CustomNavbar = () => {
  return (
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Brand href="#">
          <img src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyBBGYm2egJ1w0pyQJhjIXh64fwV5wdu87Jg&s"} alt="Tangerois Logo" />
          Tangerois 
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#">Accueil</Nav.Link>
          <Nav.Link href="#">Produits</Nav.Link>
          <Nav.Link href="#">Contact</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
