import { FormProvider, useForm } from "react-hook-form";
import { Button, InputField } from "../../../common";
import styles from "./styles.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRightToBracket } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import ROUTES from "../../../../routes";
import { useCredentials } from "../../../../contexts";

export type SignupFormData = {
  username: string;
  password: string;
  confirmPassword: string;
};

export const SignupForm = () => {
  const formFields = useForm<SignupFormData>();
  const navigate = useNavigate()
  const password = formFields.watch("password");
  const { signup } = useCredentials()


  const onSubmit = (data: SignupFormData) => {
    if (signup(data.username, data.password)) {
      alert("User Sign up Successfully, Please Login now");
      navigate(ROUTES.LOGIN)
    }
    else {
      alert("User Already exist, Please login");
    }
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
                <h3>Create an account to Continue</h3>
                <p>Create an account to access all the features in this app</p>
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
              <InputField
                name="confirmPassword"
                label="Repeat Password"
                placeholder="Enter your password again"
                type="password"
                validationObject={{
                  required: {
                    value: true,
                    message: "This Field is Required",
                  },
                  validate: (value) =>
                    value === password || "Passwords do not match",
                }}
              />
              <Button label="Sign Up" type="submit" />
            </div>
          </div>
          <p className={styles.bottomText}>Do not have an account? <Link to={ROUTES.LOGIN}><span>Sign In</span></Link></p>
        </form>
      </div>
    </FormProvider>
  );
};
