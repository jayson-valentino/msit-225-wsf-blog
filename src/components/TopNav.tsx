import { useState, type JSX, type MouseEvent } from "react";
import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Offcanvas from "react-bootstrap/Offcanvas";

export default function TopNav(): JSX.Element {
  const expand = "lg";
  const [expanded, setExpanded] = useState(false);

  const handleDiscussionClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setExpanded(false); // close the offcanvas on mobile
    const el = document.getElementById("discussion");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      // keep the URL hash in sync (optional)
      history.replaceState(null, "", "#discussion");
    }
  };

  return (
    <Navbar
      key={expand}
      expand={expand}
      bg="dark"
      variant="dark"
      sticky="top"
      expanded={expanded}
    >
      <Container>
        <Navbar.Brand href="/">Modern Web</Navbar.Brand>
        <Navbar.Toggle
          aria-controls={`offcanvasNavbar-expand-${expand}`}
          onClick={() => setExpanded((p) => !p)}
        />
        <Navbar.Offcanvas
          id={`offcanvasNavbar-expand-${expand}`}
          aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
          placement="end"
        >
          <Offcanvas.Header closeButton onHide={() => setExpanded(false)}>
            <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
              Modern Web
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <Nav className="ms-auto">
              <Nav.Link href="#latest">Latest</Nav.Link>
              <Nav.Link href="#topics">Topics</Nav.Link>
              <Nav.Link href="#discussion" onClick={handleDiscussionClick}>
                Discussion
              </Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}
