import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
// SourDonut 디자인 시스템(github:thumbjiho/sourdonut). 토큰과 sd-* 클래스를 먼저 읽고, 이 게임의 스타일이 그 위에 놓인다
import "sourdonut/tokens.css";
import "sourdonut/components.css";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
