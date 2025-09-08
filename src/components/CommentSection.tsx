import Card from "react-bootstrap/Card";
import CommentList from "./CommentList";
import CommentForm from "./CommentForm";
import { useEffect, useState } from "react";
import { getComments, addComment } from "../utils/commentsApi";
import type { Comment } from "../types";

type Props = {
  postId: string;
};

export default function CommentSection({ postId }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    setComments(getComments(postId));
  }, [postId]);

  function handleAdd({ name, message }: { name: string; message: string }) {
    const next = addComment(postId, { name, message });
    setComments(next);
  }

return (
<section id="discussion">
        <Card className="border-0 shadow-sm">
        <Card.Header as="h3" className="h5 mb-0">
            Comments ({comments.length})
        </Card.Header>
        <Card.Body>
            <CommentForm onSubmit={handleAdd} />
            <hr />
            <CommentList comments={comments} />
        </Card.Body>
        </Card>
    </section>
);
}
