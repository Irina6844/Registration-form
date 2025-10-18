import { Formik, Field, ErrorMessage, Form } from "formik";
import { validateSchema } from "./schema/FormsValidation.js";
import { FaEyeSlash, FaEye } from "react-icons/fa";
import "./App.css";
import { useState } from "react";

function App() {
  let [shnowAndHide, setShowAndHide] = useState(false);
  let [shnowAndHidePass, setShowAndHidePass] = useState(false);

  return (
    <>
      <div className="main">
        <h2 className="formTitle">REGISTRATION FORM</h2>
        <Formik
          initialValues={{
            name: "",
            surname: "",
            password: "",
            confirmPassword: "",
            email: "",
          }}
          onSubmit={(values) => console.log(values)}
          validationSchema={validateSchema}
        >
          <Form className="form">
            <label>Name</label>
            <Field name="name" placeholder="Enter your name" />

            <ErrorMessage name="name">
              {(msg) => <p className="error">{msg}</p>}
            </ErrorMessage>

            <label>Surname</label>
            <Field name="surname" placeholder="Enter your surname" />
            <ErrorMessage name="surname">
              {(msg) => <p className="error">{msg}</p>}
            </ErrorMessage>

            <label>Password</label>

            <div className="parent">
              <Field
                name="password"
                placeholder="Enter your password"
                type={shnowAndHide ? "text" : "password"}
              />
              {shnowAndHide ? (
                <FaEye
                  onClick={() => setShowAndHide(false)}
                  className="eyeIcon"
                />
              ) : (
                <FaEyeSlash
                  onClick={() => setShowAndHide(true)}
                  className="eyeIcon"
                />
              )}
            </div>

            <ErrorMessage name="password">
              {(msg) => <p className="error">{msg}</p>}
            </ErrorMessage>

            <label>Re-enter</label>
            <div className="parent">
              <Field
                name="confirmPassword"
                placeholder="Re-Enter your password"
                type={shnowAndHidePass ? "text" : "password"}
              />
              {shnowAndHidePass ? (
                <FaEye
                  onClick={() => setShowAndHidePass(false)}
                  className="eyeIcon"
                />
              ) : (
                <FaEyeSlash
                  onClick={() => setShowAndHidePass(true)}
                  className="eyeIcon"
                />
              )}
            </div>
            <ErrorMessage name="confirmPassword">
              {(msg) => <p className="error">{msg}</p>}
            </ErrorMessage>

            <label>Email</label>
            <Field name="email" placeholder="Enter your email" />
            <ErrorMessage name="email">
              {(msg) => <p className="error">{msg}</p>}
            </ErrorMessage>

            <button type="submit">Login</button>
          </Form>
        </Formik>
      </div>
    </>
  );
}

export default App;
