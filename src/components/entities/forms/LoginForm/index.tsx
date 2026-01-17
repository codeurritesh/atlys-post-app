import { FormProvider, useForm } from "react-hook-form";
import { Button, InputField } from "../../../common";
import styles from "./styles.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import ROUTES from "../../../../routes";

export type LoginFormData = {
  username: string;
  password: string;
};

export const LoginForm = () => {
  const formFields = useForm<LoginFormData>();

    const onSubmit = (data: LoginFormData) => {
    console.log("Form Data:", data);
  };
  return (
    <FormProvider {...formFields}>
      <div className={styles.wrapper}>
        <form onSubmit={formFields.handleSubmit(onSubmit)}>
        <div className={styles.innerWrapper}>
          <div className={styles.topSection}>
            <FontAwesomeIcon
              icon={faArrowRightToBracket}
              className={styles.icon}
            />
            <div className={styles.contentSection}>
              <h3>Sign in to Continue</h3>
              <p>Sign in to access all the features in this app</p>
            </div>
          </div>

          <div className={styles.fieldsWrapper}>
            <InputField
              name="username"
              label="Email or username"
              placeholder="Enter your email or username"
              validationObject={{
                required: {
                  value: true,
                  message: "This Field is Required",
                },
              }}
            />
            <InputField
              name="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
              validationObject={{
                required: {
                  value: true,
                  message: "This Field is Required",
                },
              }}
            />
            <Button label="Sign In" type="submit" />
          </div>
        </div>
        <p className={styles.bottomText}>Do not have an account? <Link to={ROUTES.SIGNUP}><span>Sign Up</span></Link></p>
        </form>
        </div>
    </FormProvider>
  );
};
