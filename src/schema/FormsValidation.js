import * as YUP from "yup";

export const validateSchema = YUP.object().shape({
  name: YUP.string()
    .min(5, "Min Length")
    .max(10, "Max Error")
    .required("Filed is required"),
  surname: YUP.string()
    .min(5, "Min Length")
    .max(10, "Max Error")
    .required("Filed is required"),
  password: YUP.string()
  .min(5)
  .required("Filed is required"),
  confirmPassword: YUP.string()
  .oneOf([YUP.ref("password")], "Passwords must match")
  .required("Filed is required"),

     email: YUP.string().email('Invalid email').required('Filed is required'),
});
