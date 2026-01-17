import { LoginForm } from "../../components/entities";
import styles from "./styles.module.css";

export const LoginPage = () => {
  return (
    <div className={styles.wrapper}>
      <LoginForm />
    </div>
  );
};
