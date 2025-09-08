import { useEffect, useRef, useState, type FormEvent } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";

type Props = {
  onSubmit: (data: { name: string; message: string }) => void;
};

export default function CommentForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const liveRef = useRef<HTMLDivElement>(null);

  const nameValid = name.trim().length >= 2;
  const messageValid = message.trim().length >= 5;

  useEffect(() => {
    if (submitted && liveRef.current) {
      liveRef.current.focus();
    }
  }, [submitted]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!nameValid || !messageValid) return;
    onSubmit({ name: name.trim(), message: message.trim() });
    setName("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 1500);
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Alert
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`p-2 mb-3 ${submitted ? "" : "visually-hidden"}`}
        tabIndex={-1}
        ref={liveRef}
      >
        Comment submitted
      </Alert>

      <Form.Group className="mb-3" controlId="cName">
        <Form.Label>Your name</Form.Label>
        <Form.Control
          type="text"
          placeholder="Jane Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          aria-invalid={!nameValid}
        />
        {!nameValid && (
          <Form.Text className="text-danger">
            Please enter at least 2 characters.
          </Form.Text>
        )}
      </Form.Group>

      <Form.Group className="mb-3" controlId="cMessage">
        <Form.Label>Comment</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          placeholder="Share your thoughts..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          aria-invalid={!messageValid}
        />
        {!messageValid && (
          <Form.Text className="text-danger">
            Please enter at least 5 characters.
          </Form.Text>
        )}
      </Form.Group>

      <div className="d-flex gap-2">
        <Button type="submit" variant="primary" disabled={!nameValid || !messageValid}>
          Post comment
        </Button>
        <Button
          type="button"
          variant="outline-secondary"
          onClick={() => {
            setName("");
            setMessage("");
          }}
        >
          Clear
        </Button>
      </div>
    </Form>
  );
}
