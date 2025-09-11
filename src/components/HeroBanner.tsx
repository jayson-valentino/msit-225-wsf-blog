import Container from "react-bootstrap/Container";
import type { CSSProperties } from "react";

type Props = {
  title: string;
  subtitle: string;
};

export default function HeroBanner({ title, subtitle }: Props) {
  const style: CSSProperties = {
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundColor: "#343a40",
  };

  return (
    <section
      style={style}
      className="text-white d-flex align-items-center"
      aria-label="Cover"
    >
      <Container className="py-5">
        <h1 id="post-title" className="display-5 fw-bold">
          {title}
        </h1>
        <p className="lead mb-0">{subtitle}</p>
      </Container>
    </section>
  );
}
