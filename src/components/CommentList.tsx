import ListGroup from "react-bootstrap/ListGroup";
import type { Comment } from "../types";

type Props = {
  comments: Comment[];
};

export default function CommentList({ comments }: Props) {
  if (!comments.length) {
    return <p className="mb-0 text-muted">Be the first to comment.</p>;
  }
  return (
    <ListGroup as="ul" variant="flush">
      {comments.map((c) => (
        <ListGroup.Item as="li" key={c.id} className="px-0">
          <div className="fw-semibold">{c.name}</div>
          <div className="small text-muted">
            {new Date(c.createdAt).toLocaleString()}
          </div>
          <p className="mb-0 mt-1">{c.message}</p>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
