export default function Tabs({ button, children, ButtonsContainer = "menu" }) {
  return (
    <>
      <ButtonsContainer>{button}</ButtonsContainer>
      {children}
    </>
  );
}
