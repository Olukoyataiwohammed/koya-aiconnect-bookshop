
import { AiChatInline } from "@tensorpass/aiconnect-react";
import "./App.css";

const books = [
  {
    title: "Things Fall Apart",
    author: "Chinua Achebe",
    genre: "Fiction",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    genre: "Self-help",
  },
  {
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Adventure",
  },
];

const SYSTEM = `
You are the official AI assistant for AI Connect Bookshop.

Your job is to recommend and discuss ONLY books available
in our current catalog.

AVAILABLE BOOKS:
${books.map(
  (book, index) =>
    `${index + 1}. ${book.title} by ${book.author} - ${book.genre}`
).join("\n")}

STRICT RULES:
- Never recommend books outside this catalog.
- Never invent book titles or authors.
- If a customer asks for an unavailable book, politely explain
  that it is not currently available.
- Recommend the closest available alternative.
- Explain why each recommended book matches the customer's interests.
- Be friendly, professional and concise.
`;

export default function App() {
  return (
    <main className="shop">
      <h1>AI Connect Bookshop</h1>
      <p>Welcome to our bookshop.</p>

      <section style={{ marginTop: "40px" }}>
        <h2>Meet our AI Book Assistant</h2>

        <AiChatInline
          system={SYSTEM}
          title="Bookshop Assistant"
          intro="Hello! Welcome to our bookshop. What kind of book are you looking for?"
          suggestions={[
            "Recommend a book for me",
            "Suggest a good adventure book",
            "I want to build better habits",
            "Tell me about Things Fall Apart",
          ]}
          credit
        />
      </section>
    </main>
  );
}
