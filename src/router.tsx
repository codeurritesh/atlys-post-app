import { BrowserRouter, Routes, Route } from "react-router-dom";
import ROUTES from "./routes";
import { HomePage, LoginPage, SignupPage } from "./pages";

const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route key={ROUTES.HOME} path={ROUTES.HOME} element={<HomePage />} />
        <Route key={ROUTES.HOME} path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route
          key={ROUTES.HOME}
          path={ROUTES.SIGNUP}
          element={<SignupPage />}
        />
        {/* we can add more Routes here... */}
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
