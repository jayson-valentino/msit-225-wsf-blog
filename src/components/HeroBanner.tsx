import Container from "react-bootstrap/Container";
import type { CSSProperties } from "react";

type Props = {
  title: string;
  subtitle: string;
  imgSrc: string;
};

export default function HeroBanner({ title, subtitle, imgSrc }: Props) {
  const style: CSSProperties = {
    backgroundImage: `linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.55)), url("${imgSrc}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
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
