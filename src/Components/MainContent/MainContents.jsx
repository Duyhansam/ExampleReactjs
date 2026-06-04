import Section from "./Section.jsx";
import MainContent from "./MainContent.jsx";
import { myData } from "../../data.js";

export default function MainContents() {
  return (
    <>
      <Section title="Khái niệm chính trong React" id="core-concepts">
        <ul>
          {myData.map((item) => (
            <li key={item.title}>
              <MainContent {...item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
