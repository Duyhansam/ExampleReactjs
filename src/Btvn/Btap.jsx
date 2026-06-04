import "./Btap.css";
import { useState } from "react";

function Btap() {
  const [greeting, setGreeting] = useState("Chào bạn!");

  function getGreeting(hour) {
    if (hour >= 5 && hour < 12) return "Chào buổi sáng!";
    if (hour >= 12 && hour < 18) return "Chào buổi chiều!";
    return "Chào buổi tối!";
  }

  function handleClick() {
    const currentHour = new Date().getHours();

    // const currentHour = 22;

    setGreeting(getGreeting(currentHour));
  }

  return (
    <div className="btap-container">
      <h2>{greeting}</h2>

      <button onClick={handleClick}>Cập nhật lời chào</button>
    </div>
  );
}

export default Btap;
