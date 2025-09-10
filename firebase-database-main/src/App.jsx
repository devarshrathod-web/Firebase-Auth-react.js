 import { Link } from "react-router-dom";
import Allrautse from "./Routes/Allrautse";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Button from "react-bootstrap/Button";
import { signOut } from "firebase/auth";
import { auth } from "./firebase/firebase";

function App() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
    signOut(auth);
  };

  return (
    <>
      <Navbar bg="dark" expand="lg" variant="dark" sticky="top">
        <Container>
          {/* Brand / Logo */}
          <Navbar.Brand as={Link} to="/Home" className="fw-bold fs-4">
           Hellycat
          </Navbar.Brand>

          {/* Mobile Toggle */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          {/* Menu Items */}
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/Home">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/Product">
                Product
              </Nav.Link>
              <Nav.Link as={Link} to="/Addproduct">
                Add Product
              </Nav.Link>
            </Nav>

            {/* Auth Buttons */}
            <Nav>
              <Nav.Link as={Link} to="/login">
                Login
              </Nav.Link>
              <Button
                variant="outline-light"
                size="sm"
                className="ms-2"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Routes */}
      <Allrautse />
    </>
  );
}

export default App;
