import { Routes, Route } from "react-router-dom";
import ROUTES from "./routes";
import { HomePage, LoginPage, SignupPage } from "./pages";

const AppRouter = () => {
  return (
    <Routes >
      <Route key={ROUTES.HOME} path={ROUTES.HOME} element={<HomePage />} />
      <Route key={ROUTES.HOME} path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route
        key={ROUTES.HOME}
        path={ROUTES.SIGNUP}
        element={<SignupPage />}
      />
    </Routes>
  );
};

export default AppRouter;
