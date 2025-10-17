import * as YUP from "yup";

export const validateSchema = YUP.object().shape({
  name: YUP.string()
    .min(5, "Min Length")
    .max(10, "Max Error")
    .required("Filed is reuqired"),
  surname: YUP.string()
    .min(5, "Min Length")
    .max(10, "Max Error")
    .required("Filed is reuqired"),
  password: YUP.string()
  .min(5)
  .required("Filed is reuqired"),
  confirmPassword: YUP.string()
  .oneOf([YUP.ref("password")], "Passwords must match")
  .required("Filed is reuqired"),

     email: YUP.string().email('Invalid email').required('Required'),
});
