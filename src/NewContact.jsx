import { Box, Button, Stack, Typography } from "@mui/material";
import { Field, FieldArray, Formik } from "formik";
import { TextField } from "formik-mui";
import * as Yup from "yup";

const NewContact = () => {
  const validationSchema = Yup.object({
    companyName: Yup.string().required("company name is required"),

    contacts: Yup.array()
      .of(
        Yup.object({
          email: Yup.string()
            .email("enter a valid email")
            .required("email is required"),
          password: Yup.string()
            .min(6, "password must be 6 char long")
            .required("password is required"),
        })
      )
      .min(1, "atleast one contact is required"),
  });

  const handleSubmitForm = (values, { setSubmitting }) => {
    console.log(values);
    alert(`${values}`);
    setSubmitting(false);
  };

  const handleUp = (swap, index) => {
    swap(index, index - 1);
  };

  const handleDown = (swap, index) => {
    swap(index, index + 1);
  };

  return (
    <Formik
      initialValues={{
        companyName: "",
        contacts: [{ email: "", password: "" }],
      }}
      validationSchema={validationSchema}
      onSubmit={handleSubmitForm}
      enableReinitialize
    >
      {({ handleSubmit, values, isSubmitting }) => (
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ maxWidth: 600, mx: "auto", my: 3 }}
        >
          <Stack spacing={3}>
            <Typography variant="h4" sx={{ fontWeight: "bold" }}>
              Corporate Registration
            </Typography>

            <Field
              name="companyName"
              component={TextField}
              label="Company Name"
              fullWidth
            />

            <Typography variant="h6">Contact Persons</Typography>

            <FieldArray name="contacts">
              {({ push, remove, swap }) => (
                <Stack spacing={3}>
                  {values.contacts.map((contact, index) => (
                    <Box
                      sx={{
                        border: "0.5px solid black",
                        p: 2,
                        borderRadius: 2,
                      }}
                      key={index}
                    >
                      <Stack spacing={3}>
                        <Stack
                          direction="row"
                          spacing={2}
                          sx={{ alignItems: "center" }}
                        >
                          <Typography variant="body1">
                            Contact {index + 1}
                          </Typography>

                          {values.contacts.length !== 0 &&
                            index !== values.contacts.length - 1 && (
                              <Button onClick={() => handleDown(swap, index)}>
                                Swap Down
                              </Button>
                            )}

                          {values.contacts.length !== 0 && index !== 0 && (
                            <Button onClick={() => handleUp(swap, index)}>
                              Swap Up
                            </Button>
                          )}
                        </Stack>

                        <Field
                          name={`contacts.${index}.email`}
                          label="Email"
                          component={TextField}
                          fullWidth
                          type="email"
                        />
                        <Field
                          name={`contacts.${index}.password`}
                          label="Password"
                          component={TextField}
                          fullWidth
                          type="password"
                        />

                        <Button
                          color="error"
                          variant="text"
                          disabled={values.contacts.length === 1}
                          onClick={() => remove(index)}
                        >
                          Remove contact
                        </Button>
                      </Stack>
                    </Box>
                  ))}

                  <Button
                    variant="outlined"
                    onClick={() => push({ email: "", password: "" })}
                  >
                    Add Contact
                  </Button>
                </Stack>
              )}
            </FieldArray>

            <Button
              variant="contained"
              color="success"
              type="submit"
              disabled={isSubmitting}
            >
              Submit
            </Button>
          </Stack>
        </Box>
      )}
    </Formik>
  );
};

export default NewContact;
