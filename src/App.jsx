import { AiChatPopup } from "@tensorpass/aiconnect-react";
import "./App.css";

const books = [
  { title: "Things Fall Apart", author: "Chinua Achebe", genre: "Fiction" },
  { title: "Atomic Habits", author: "James Clear", genre: "Self-help" },
  { title: "The Alchemist", author: "Paulo Coelho", genre: "Adventure" },
];

const SYSTEM = `
You are a helpful bookshop assistant.
Recommend books based on the visitor's interests.
Our current catalog:
${books.map((book) =>
  `${book.title} by ${book.author} (${book.genre})`
).join("\n")}
Only recommend books from this catalog.
`;

export default function App() {
  return (
    <main className="shop">
      <h1>AI Connect Bookshop</h1>
      <p>Browse our collection of books.</p>

      <section className="catalog">
        {books.map((book) => (
          <article className="book" key={book.title}>
            <span>{book.genre}</span>
            <h2>{book.title}</h2>
            <p>By {book.author}</p>
          </article>
        ))}
      </section>

      <AiChatPopup
        system={SYSTEM}
        suggestions={[
          "Which book should I read to build better habits?",
          "Recommend an adventure book.",
        ]}
        credit
      />
    </main>
  );
}