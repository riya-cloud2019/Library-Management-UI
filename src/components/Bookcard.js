import "./Bookcard.css";

function Bookcard({ title, author, available, image }) {
  return (
    <div className="book-card">
      {image && (
        <img src={image} alt={title} className="book-img" />
      )}

      <h3>{title}</h3>
      <p className="author">by {author}</p>

      {available ? (
        <p className="status available">Available</p>
      ) : (
        <p className="status issued">Issued</p>
      )}
    </div>
  );
}

export default Bookcard;
