export type PostSection = {
  heading: string;
  body: string;
};

export type Post = {
  id: string;
  title: string;
  date: string; // ISO string
  author: string;
  cover: string; // public path
  summary: string;
  sections: PostSection[];
  tags: string[];
};

export type Comment = {
  id: string;
  name: string;
  message: string;
  createdAt: string; // ISO
};
