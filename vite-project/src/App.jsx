import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Section1 from "./Components/Section1/Section1";
import Section2 from "./Components/Section2/Section2";

function App() {
  const [count, setCount] = useState(0);

  const users = [
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(54.6% 0.245 262.881)',
      tag: "Satisfied ",
    },
    {
      img: "https://images.unsplash.com/photo-1628125660717-5190c3fdfb86?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(89.7% 0.196 126.665)',
      tag: "Underserved ",
    },
    {
      img: "https://images.unsplash.com/photo-1578933301026-3e5e901126dc?q=80&w=673&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(66.7% 0.295 322.15)',
      tag: " Underbanked",
    },
    {
      img: "https://images.unsplash.com/photo-1762341120746-37b4ebad0c99?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(84.1% 0.238 128.85)',
      tag: " Satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1731355866960-ba7a42b70b41?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(44.3% 0.11 240.79)',
      tag: " Underbanked",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1723618936097-f78940fb26eb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color: 'oklch(71.2% 0.194 13.428)',
      tag: "Buttomdonw",
    },
    {
      img: "https://images.unsplash.com/photo-1585554414795-7276ad95aa6a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      intro: "",
      color:"oklch(82.8% 0.189 84.429)",
      tag: " Dambaked",
    },
  ];

  return (
    <div>
      <Section1 users = {users}/>
      <Section2 />
    </div>
  );
}

export default App;
