// import { Card } from "../Card/Card";
// import HTML from "../../assets/pic/html.png";
// import CSS from "../../assets/pic/css3.jpg";
// import JS from "../../assets/pic/js.webp";
// import REACT from "../../assets/pic/react-js.png";
// import styled from "./Blog.module.css";

// export const Blog = () => {
//   return (
//     <div className={styled.blogContainer}>
//       <Card title={"HTML آموزش "} image={HTML} author={"محمدخانی"}>
//         <p> ساختار صفحات وب را ایجاد می‌کند، مثل اسکلت یک ساختمان </p>
//       </Card>
//       <Card title={"CSS آموزش "} image={CSS} author={"محمدخانی"} />
//       <Card title={"JS آموزش "} image={JS} author={"محمدخانی"} />
//       <Card title={"JS آموزش "} image={JS} author={"محمدخانی"} />{" "}
//       <Card title={"HTML آموزش "} image={HTML} author={"محمدخانی"}>
//         <p> ساختار صفحات وب را ایجاد می‌کند، مثل اسکلت یک ساختمان </p>
//       </Card>
//       <Card title={"CSS آموزش "} image={CSS} author={"محمدخانی"} />
//       <Card title={"JS آموزش "} image={JS} author={"محمدخانی"} />
//       <Card title={"REACT آموزش "} image={REACT} author={"محمدخانی"} />
//     </div>
//   );
// };

// fetch api
import { Card } from "../Card/Card";
import styled from "./Blog.module.css";
import { useEffect, useState } from "react";

export const Blog = () => {
  const [cards, setCards] = useState([]);
  async function getCards() {
    const response = await fetch("/data.json");
    const data = await response.json();
    setCards(data.cards);
  }
  useEffect(() => {
    getCards();
  }, []);

  return (
    <div className={styled.blogContainer}>
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          image={card.imageUrl}
          author={card.author}
        >
          <p> {card.description}</p>
        </Card>
      ))}
    </div>
  );
};
