import anh from "../../img/logo.jpg";
import "./Header.css";

function Header() {
  return (
    <>
      <header>
        <img src={anh} alt="Tuhoc.cc" />
        <h1>ReactJS</h1>
        <p>
          Học React - Khám phá cách xây dựng ứng dụng linh hoạt, hiện đại, và
          đầy sáng tạo!
        </p>
      </header>
    </>
  );
}
export default Header;
