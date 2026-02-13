import Bookcard from "./Bookcard";

function Booklist({ books }) {
  return (
    <div className="products-container">
      {books.length === 0 ? (
        <p style={{ textAlign: "center" }}>No books available</p>

      ) : (
        books.map((book) => (
          <Bookcard
            key={book.id}
            title={book.title}
            author={book.author}
            available={book.available}
          />
        ))
      )}
    </div>
  );
}

export default Booklist;
