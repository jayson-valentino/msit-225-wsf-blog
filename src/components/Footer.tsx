import Container from "react-bootstrap/Container";

export default function Footer() {
  return (
    <footer className="bg-dark text-white-50 py-4 mt-5">
      <Container className="text-center small">
        © {new Date().getFullYear()} Jayson Valentino — Built with React-Bootstrap
      </Container>
    </footer>
  );
}
