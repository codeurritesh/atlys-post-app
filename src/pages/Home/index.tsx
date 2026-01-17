import { FormProvider, useForm } from "react-hook-form";
import { Button, InputField } from "../../components/common";
import { LoginForm } from "../../components/entities";

type LoginFormValues = {
  email: string;
};

export const HomePage = () => {
  const form = useForm<LoginFormValues>();

  const onSubmit = (data: LoginFormValues) => {
    console.log("Form Data:", data);
  };

  return (
    <div>
      <LoginForm />
      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <InputField
            name="email"
            label="Email or username"
            placeholder="Enter your email or username"
            validationObject={{
              required: {
                value: true,
                message: "Required",
              },
            }}
          />

          <Button label="Login" type="submit" />
        </form>
      </FormProvider>
    </div>
  );
};
