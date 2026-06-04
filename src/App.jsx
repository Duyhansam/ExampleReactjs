import "./App.css";
import Header from "./Components/Header/Header.jsx";
import Btap from "./Btvn/Btap.jsx";
import MainContents from "./Components/MainContent/MainContents.jsx";
import Examples from "./Components/MainContent/Examples.jsx";

function App() {
  return (
    <>
      <Header />
      <Btap />
      <main>
        <MainContents />
        <Examples />
      </main>
    </>
  );
}

export default App;
