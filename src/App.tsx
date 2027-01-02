import { Route, Routes, useLocation } from "react-router-dom";
import Loading from "./layout/Loading/Loading";
import StartedMenu from "./layout/StartedMenu/StartedMenu";
import Glava1 from "./pages/Glava1/Glava1";

function App() {
  const { pathname } = useLocation();

  return (
    <Routes>
      <Route element={<StartedMenu />} path="/" />

      <Route element={<Loading key={pathname} />}>
        <Route element={<Glava1 />} path="/glava1" />
      </Route>
    </Routes>
  );
}

export default App;
