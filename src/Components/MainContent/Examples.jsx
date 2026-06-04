import { useState } from "react";
import { EXAMPLES } from "../../data.js";
import TabButton from "../TabButton.jsx";
import Section from "./Section.jsx";
import Tabs from "./Tabs.jsx";

export default function Examples() {
  const [selectedTab, setSelectedTab] = useState(false);
  let tabContent = "Vui lòng chọn một tab để xem nội dung.";

  if (selectedTab) {
    tabContent = (
      <div id="tab-content">
        <h2>{EXAMPLES[selectedTab].title}</h2>
        <p>{EXAMPLES[selectedTab].desc}</p>
        <pre>{EXAMPLES[selectedTab].code}</pre>
      </div>
    );
  }
  function handleSelect(tab) {
    setSelectedTab(tab);
  }
  return (
    <Section title="Examples" id="examples" className="demo_class" moi="moi">
      {/* prettier-ignore */}
      <Tabs
          
           button={<> <li><TabButton onClick={() => {handleSelect(`components`)}}>Components</TabButton></li>
            <li><TabButton onClick={() => {handleSelect(`jsx`)}}>JSX</TabButton></li>
            <li><TabButton onClick={() => {handleSelect(`props`)}}>Props</TabButton></li>
            <li><TabButton onClick={() => {handleSelect(`state`)}}>State</TabButton></li>
          </>}>
          
          {tabContent}
          </Tabs>
    </Section>
  );
}
