import Note from "./component/note";
import Section1 from "./component/section1/section1";
const App = () => {
  const user = [
    {
      img: "https://images.unsplash.com/photo-1752170080622-18196de87763?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      tag: "Satisfied",
      info: "",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      tag: "UNderrated",
      info: "",
    },
    {
      img: "https://images.unsplash.com/photo-1590650467980-8eadfa86ff48?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      tag: "overrated",
      info: "",
    },
     {
      img: "https://images.unsplash.com/photo-1752170080622-18196de87763?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D",
      tag: "Sasfied",
      info: "",}
  ];
  return (
    <>
      <Section1  user={user}/>
    </>
  );
};
export default App;
