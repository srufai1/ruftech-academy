import Bar from "./bar";
import "./styles.css";
export default function Layout({children}) { return <html lang="en"><body><main>{children}</main><Bar/></body></html>; }
