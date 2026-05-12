import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useState } from "react";

const contactSchema = Yup.object({
  email: Yup.string().email("Invalid email format").required("Email is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  phone: Yup.string()
    .matches(/^[0-9]*$/, "Phone must be numbers only")
    .notRequired(),
  message: Yup.string()
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must not exceed 500 characters")
    .required("Message is required"),
});

const inputClassName =
  "w-full rounded-2xl border border-green-100 bg-white/90 px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-green-600 focus:ring-4 focus:ring-green-100";

export default function ContactUs() {
  const [success, setSuccess] = useState("");

  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(220,252,231,0.8),_transparent_24%),radial-gradient(circle_at_bottom_left,_rgba(187,247,208,0.4),_transparent_22%)]" />
      <div className="relative max-w-6xl mx-auto grid gap-8 lg:grid-cols-[0.92fr_1.08fr] items-start">
        <div className="rounded-[2rem] bg-white/85 border border-green-100 p-8 shadow-xl shadow-green-100/60 backdrop-blur-sm lg:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-700">
            Contact Us
          </p>
          <h1 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            We are here to help with your shopping experience.
          </h1>
          <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
            Whether you have a question about products, your cart, or your account, send
            us a message and we will get back to you as soon as possible.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-2xl bg-green-50 p-4">
              <h2 className="text-sm font-semibold text-green-900">Customer support</h2>
              <p className="mt-2 text-sm text-green-900/70">
                Available every day to help with orders, product details, and general
                questions.
              </p>
            </div>
            <div className="rounded-2xl bg-green-900 p-5 text-white">
              <p className="text-sm font-semibold">Quick contact</p>
              <p className="mt-3 text-sm text-white/75">support@productsapp.com</p>
              <p className="mt-1 text-sm text-white/75">+20 100 000 0000</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-green-100 bg-white/90 p-6 shadow-xl shadow-green-100/60 backdrop-blur-sm sm:p-8">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-green-700">
              Send Message
            </p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">Let&apos;s talk</h2>
            <p className="mt-2 text-sm text-gray-500">
              Fill out the form and we&apos;ll reach out soon.
            </p>
          </div>

          <Formik
            initialValues={{
              email: "",
              firstName: "",
              lastName: "",
              phone: "",
              message: "",
            }}
            validationSchema={contactSchema}
            onSubmit={(values, { resetForm }) => {
              console.log(values);
              setSuccess("Your message has been sent successfully. We will contact you soon.");
              resetForm();
            }}
          >
            <Form className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    First Name
                  </label>
                  <Field
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="Enter your first name"
                    className={inputClassName}
                  />
                  <ErrorMessage
                    name="firstName"
                    component="p"
                    className="mt-2 text-sm text-red-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block text-sm font-medium text-gray-700"
                  >
                    Last Name
                  </label>
                  <Field
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Enter your last name"
                    className={inputClassName}
                  />
                  <ErrorMessage
                    name="lastName"
                    component="p"
                    className="mt-2 text-sm text-red-500"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <Field
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className={inputClassName}
                  />
                  <ErrorMessage name="email" component="p" className="mt-2 text-sm text-red-500" />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <Field
                    id="phone"
                    type="text"
                    name="phone"
                    placeholder="Optional"
                    className={inputClassName}
                  />
                  <ErrorMessage name="phone" component="p" className="mt-2 text-sm text-red-500" />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
                  Message
                </label>
                <Field
                  as="textarea"
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help you"
                  rows="6"
                  className={`${inputClassName} resize-none`}
                />
                <ErrorMessage name="message" component="p" className="mt-2 text-sm text-red-500" />
              </div>

              <button
                type="submit"
                className="w-full rounded-2xl bg-green-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
              >
                Send Message
              </button>

              {success && (
                <div className="rounded-2xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
                  {success}
                </div>
              )}
            </Form>
          </Formik>
        </div>
      </div>
    </section>
  );
}
