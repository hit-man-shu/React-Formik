import "./styles.css";
import * as Yup from "yup";
import { Field, Formik } from "formik";
import { Box, Typography, Stack, Button } from "@mui/material";
import { TextField } from "formik-mui";
import { useEffect, useState } from "react";

export default function App() {
  const validationSchema = Yup.object({
    email: Yup.string()
      .email("please enter a valid email")
      .required("email is required"),
    password: Yup.string()
      .min(6, "minimum 6 char is required")
      .required("password is required"),
  });

  const [user, setUser] = useState({ email: "", password: "" });

  useEffect(() => {
   const timeout =   setTimeout(() => {
      setUser({ email: "himanshu@gmail.com", password: "123" });
    }, 2000);

    return ()=>{
      clearTimeout(timeout)
    }
  }, []);

  const handleFormSubmit = (values, { setSubmitting, resetForm }) => {
    // alert(`${values.email} ${values.password}`);
    setTimeout(() => {
      console.log(values, "values");
      setSubmitting(false);

      resetForm();
    }, 2000);
  };

  return (
    <div className="App">
      <h1>Formik with yup validation</h1>

      <Formik
        initialValues={user}
        validationSchema={validationSchema}
        enableReinitialize
        onSubmit={handleFormSubmit}
      >
        {({ handleSubmit, isSubmitting }) => (
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ mx: "auto", my: 8 }}
          >
            <Typography variant="h5" sx={{ mb: 8 }}>
              Registration form
            </Typography>

            <Stack spacing={3}>
              <Field
                label="Email"
                component={TextField}
                name="email"
                fullWidth
              />
              <Field
                label="Password"
                name="password"
                component={TextField}
                type="password"
                fullWidth
              />

              <Button type="submit" variant="contained" disabled={isSubmitting}>
                Submit
              </Button>
            </Stack>
          </Box>
        )}
      </Formik>
    </div>
  );
}
