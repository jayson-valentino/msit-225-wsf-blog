import Badge from "react-bootstrap/Badge";
import type { Post } from "../types";

type Props = {
  post: Post;
};

export default function BlogArticle({ post }: Props) {
  return (
    <>
      <header className="mb-4">
        <div className="text-muted small">
          {new Date(post.date).toLocaleDateString()} • {post.author}
        </div>
        <p className="lead mt-2">{post.summary}</p>
        <div className="d-flex flex-wrap gap-2 mt-2" aria-label="Tags">
          {post.tags.map((t) => (
            <Badge bg="secondary" key={t} className="rounded-pill">
              {t}
            </Badge>
          ))}
        </div>
      </header>

      {post.sections.map((s, i) => (
        <section key={i} className="mb-4">
          <h2 className="h4">{s.heading}</h2>
          {s.body.split("\n").map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </section>
      ))}
    </>
  );
}
