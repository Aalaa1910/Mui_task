import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

const registerSchema = Yup.object({
  name: Yup.string()
    .min(3, "Name must be at least 3 characters")
    .required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

const inputClassName =
  "w-full rounded-2xl border border-green-100 bg-white/90 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100";

export default function Register() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(187,247,208,0.45),_transparent_22%),radial-gradient(circle_at_bottom_right,_rgba(220,252,231,0.8),_transparent_28%)]" />
      <div className="relative max-w-6xl mx-auto grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-center">
        <div className="rounded-[2rem] bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 p-8 text-white shadow-[0_30px_70px_rgba(21,128,61,0.2)] lg:p-10">
          <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-white/85">
            Sign Up
          </p>
          <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl">
            Create your account and start shopping with ease.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
            Join the store to save favorites, manage your cart faster, and enjoy a
            cleaner shopping experience built around your style.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h2 className="text-sm font-semibold">Why sign up?</h2>
              <p className="mt-2 text-sm text-white/75">
                Track products you love, move through checkout faster, and keep your
                shopping organized in one place.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
              <h2 className="text-sm font-semibold">Already exploring?</h2>
              <p className="mt-2 text-sm text-white/75">
                You can still browse products anytime and come back when you are ready
                to create your account.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-green-100 bg-white/90 p-6 shadow-xl shadow-green-100/60 backdrop-blur-sm sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-700">
              Welcome
            </p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">Create an account</h2>
            <p className="mt-2 text-sm text-gray-500">
              Fill in your details below to get started.
            </p>
          </div>

          <Formik
            initialValues={{
              name: "",
              email: "",
              password: "",
              confirmPassword: "",
            }}
            validationSchema={registerSchema}
            onSubmit={(values) => {
              console.log(values);
              navigate("/");
            }}
          >
            <Form className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <Field id="name" type="text" name="name" placeholder="Enter your full name" className={inputClassName} />
                <ErrorMessage name="name" component="p" className="mt-2 text-sm text-red-500" />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <Field id="email" type="email" name="email" placeholder="Enter your email" className={inputClassName} />
                <ErrorMessage name="email" component="p" className="mt-2 text-sm text-red-500" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <Field id="password" type="password" name="password" placeholder="Create a password" className={inputClassName} />
                  <ErrorMessage name="password" component="p" className="mt-2 text-sm text-red-500" />
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Confirm Password
                  </label>
                  <Field
                    id="confirmPassword"
                    type="password"
                    name="confirmPassword"
                    placeholder="Repeat your password"
                    className={inputClassName}
                  />
                  <ErrorMessage
                    name="confirmPassword"
                    component="p"
                    className="mt-2 text-sm text-red-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Create Account
              </button>

              <p className="text-center text-sm text-gray-500">
                Need help first?{" "}
                <Link to="/contact" className="font-semibold text-green-700 hover:text-green-800">
                  Contact us
                </Link>
              </p>
            </Form>
          </Formik>
        </div>
      </div>
    </section>
  );
}
