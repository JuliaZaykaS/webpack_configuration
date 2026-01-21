import { useState } from "react";
import styles from "./App.module.scss";
import { Link, Outlet } from "react-router-dom";
import pngImg from "@/assets/blue_apple.png";
import jpgImg from "@/assets/pauk.jpg";
import SvgImg from "@/assets/apple_drag.svg";

function TODO(a: number) {
  console.log("todo");
}

export const App = () => {
  const [count, setCount] = useState<number>(0);
  const increment = () => setCount((prev) => prev + 1);
  // TODO("123");
  return (
    <div data-testId="App-testid">
      <h1>{__PLATFORM__}</h1>
      <div>
        <img src={pngImg} alt="" width={100} height={100} />
        <img src={jpgImg} alt="" width={100} height={100} />
      </div>
      <div>
        <SvgImg width={100} height={100} className={styles.icon} />
      </div>
      <Link to={"/about"}>about</Link>
      <br />
      <Link to={"/shop"}>shop</Link>
      <h1>{count}</h1>
      <button className={styles.button} onClick={increment}>
        increment
      </button>
      <Outlet />
    </div>
  );
};
