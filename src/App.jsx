import { BrowserRouter,Routes,Route }
from "react-router-dom";

import Home from "./pages/Home";
import ListPage from "./pages/ListPage";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/list"
          element={<ListPage />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;