import styled from "./Card.module.css";
export const Card = ({ title, image, author, children }) => {
  return (
    <div
      className={styled.cardContainer}
      style={{ backgroundColor: "whitesmoke" }}
    >
      <h2>{title}</h2>
      <div className={styled.imgWrapper}>
        <img src={image} alt={title} />
      </div>
      <h3>نویسنده: {author}</h3>
      {children}
    </div>
  );
};
