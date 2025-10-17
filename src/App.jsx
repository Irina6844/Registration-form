import { Formik } from "formik";
import { validateSchema } from "./schema/FormsValidation";
import "./App.css";

function App() {
  return (
    <>
      <div className="main">
        <h2 className="formTitle">REGISTRATION FORM</h2>
        <Formik
          initialValues={{
            name: "",
            surname: "",
            password: "",
            confirmPassword:"",
            // email: "",
          }}
          onSubmit={(values) => console.log(values)}
          validationSchema={validateSchema}
        >
          {({ values, handleChange, handleSubmit, errors, touched }) => (
            <form onSubmit={handleSubmit} className="form">
              <label>Name</label>
              <input value={values.name} onChange={handleChange} name="name" placeholder="Enter your name"/>
              {errors.name && touched.name && (<p className="error">{errors.name}</p>)}

              <label>Surname</label>
              <input value={values.surname} onChange={handleChange} name="surname" placeholder="Enter your surname"/>
              {errors.surname && touched.surname && (<p className="error">{errors.surname}</p>
              )}

              <label>Password</label>
              {/* type="password" */}
              <input  value={values.password} onChange={handleChange} name="password" placeholder="Enter your password"/>
              {errors.password && touched.password && (<p className="error">{errors.password}</p>
              )}

               <label>Re-enter</label>
              <input  value={values.confirmPassword} onChange={handleChange} name="confirmPassword" placeholder="Re-enter your password"/>
              {errors.confirmPassword && touched.confirmPassword && (<p className="error">{errors.confirmPassword}</p>
              )}

              <label>Email</label>
              <input value={values.email} onChange={handleChange} name="email" placeholder="Enter your Email"/>
              {errors.email && touched.email && (<p className="error">{errors.email}</p>
              )}

              <button type="submit">Login</button>
            </form>
          )}
        </Formik>
      </div>
    </>
  );
}

export default App;
