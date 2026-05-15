import { BrowserRouter } from "react-router-dom";
import Products from "./Products";

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-[125dvh] bg-[#EDBB99]">
        <Products />
      </div>
    </BrowserRouter>
  );
}