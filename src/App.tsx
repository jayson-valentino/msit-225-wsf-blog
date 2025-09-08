import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import TopNav from "./components/TopNav";
import HeroBanner from "./components/HeroBanner";
import BlogArticle from "./components/BlogArticle";
import CommentSection from "./components/CommentSection";
import Footer from "./components/Footer";
import type { Post } from "./types";

export default function App() {
  const post: Post = {
    id: "web-frameworks-2025",
    title: "Web System Frameworks in 2025: What’s Worth Watching",
    date: "2025-09-08",
    author: "Jayson Valentino",
    cover: "/web-frameworks-2025-banner.png",
    summary:
      "A quick guide on which frameworks and runtimes stand out this year—balanced by DX, performance, and deployment model.",
    sections: [
      {
        heading: "Quick Picks",
        body: `If you're starting a project today:
            • Next.js 15 + React 19 — rich app platform and caching-first data layer.
            • Angular 18 — enterprise structure with a leaner, zoneless future.
            • Svelte 5 — elegant DX via Runes-based reactivity.
            • Astro — content-first speed with selective server interactivity.
            • Bun/Deno — fast, modern runtimes with compelling built-ins.`,
      },
      {
        heading: "Recommendation",
        body:
          "Choose based on your team’s strengths and hosting: Next.js/React for full-featured apps, Astro for content speed, Svelte 5 for dev joy, Angular for large org standards, and Bun/Deno when runtime features or performance are the priority.",
      },
    ],
    tags: ["Next.js", "React", "Angular", "Svelte", "Astro", "Bun", "Deno"],
  };

  return (
    <>
      <TopNav />
      <main>
        <HeroBanner
          title={post.title}
          subtitle="Short & current take on frameworks and runtimes"
          imgSrc={post.cover}
        />

        <Container className="my-5">
          <Row className="g-4">
            <Col lg={8} as="article" aria-labelledby="post-title">
              <BlogArticle post={post} />
              <hr className="my-5" />
              <CommentSection postId={post.id} />
            </Col>

            <Col lg={4} as="aside" aria-label="Sidebar">
              <div className="p-3 bg-light border rounded-3">
                <h5 className="mb-3">About this blog</h5>
                <p className="mb-0">
                  Bite-size updates on modern web frameworks, runtimes, and
                  deployment patterns written for builders who ship.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </main>
      <Footer />
    </>
  );
}
