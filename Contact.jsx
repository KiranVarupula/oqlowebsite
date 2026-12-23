
import React, { useState } from "react";

function Contact() {
  const [result, setResult] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Web3Forms email submission
  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setResult("Sending your request...");

    const form = event.target;
    const formData = new FormData(form);

    // Web3Forms Access Key
    formData.append(
      "access_key",
      "92e95cfe-e028-41b7-a73a-d22e3a67903b"
    );

    // Email subject
    formData.append("subject", "OQLO.AI Demo Request");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult("Your request has been submitted successfully. Our team will contact you soon!");
        form.reset();
      } else {
        setResult(
          data.message || "Something went wrong. Please try again."
        );
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setResult(
        "Unable to submit your request. Please check your internet connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page-section" id="contact">

      {/* SECTION HEADING */}

      <div className="section-heading">
        <span>GET IN TOUCH</span>

        <h1>Let's Build Your Digital Twin</h1>

        <p>
          Have a drone survey, 3D mapping or digital
          twin project? Contact our team.
        </p>
      </div>

      {/* CONTACT CONTAINER */}

      <div className="contact-container">

        {/* CONTACT FORM */}

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <label htmlFor="contact-name">
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

          <label htmlFor="contact-email">
            Email Address
          </label>

          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <label htmlFor="contact-service">
            Required Service
          </label>

          <select
            id="contact-service"
            name="service"
            required
            defaultValue=""
          >
            <option value="" disabled>
              Select a service
            </option>

            <option value="Drone Survey">
              Drone Survey
            </option>

            <option value="LiDAR Survey">
              LiDAR Survey
            </option>

            <option value="3D Mapping">
              3D Mapping
            </option>

            <option value="Digital Twin">
              Digital Twin
            </option>

            <option value="GIS Solutions">
              GIS Solutions
            </option>
          </select>

          <label htmlFor="contact-message">
            Project Details
          </label>

          <textarea
            id="contact-message"
            name="message"
            placeholder="Describe your project"
            rows="5"
            required
          />

          <button
            type="submit"
            className="primary-button"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Sending..."
              : "Request a Demo →"}
          </button>

          {/* FORM SUBMISSION STATUS */}

          {result && (
            <p
              className="contact-form-status"
              role="status"
              aria-live="polite"
            >
              {result}
            </p>
          )}

        </form>

        {/* CONTACT INFORMATION */}

        <div className="contact-info">

          <h2>Contact Information</h2>

          <p>
            <strong>Email:</strong>
            <br />
            <a href="mailto:sales@oqlo.ai">
              sales@oqlo.ai
            </a>
          </p>

          <p>
            <strong>Company:</strong>
            <br />
            IQLONE Technologies Private Limited
          </p>

          <p>
            <strong>Location:</strong>
            <br />
            Plot No. 1293/A, Road No. 63, Jubilee Hills,
            Hyderabad, Telangana, India.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Contact;

// function Contact() {
//   function handleSubmit(event) {
//     event.preventDefault();

//     const formData = new FormData(event.target);

//     const name = formData.get("name");
//     const email = formData.get("email");
//     const service = formData.get("service");
//     const message = formData.get("message");

//     const subject = encodeURIComponent(
//       "OQLO.AI Demo Request"
//     );

//     const body = encodeURIComponent(
//       `Name: ${name}\nEmail: ${email}\nService: ${service}\nMessage: ${message}`
//     );

//     window.location.href =
//       `mailto:info@oqlo.ai?subject=${subject}&body=${body}`;
//   }

//   return (
//     <section className="page-section">
//       <div className="section-heading">
//         <span>GET IN TOUCH</span>
//         <h1> Let's Build Your Digital Twin</h1>
//         <p>
//           Have a drone survey, 3D mapping or digital
//           twin project? Contact our team.
//         </p>
//       </div>

//       <div className="contact-container">
//         <form className="contact-form" onSubmit={handleSubmit}>
//           <label>Your Name</label>
//           <input
//             type="text"
//             name="name"
//             placeholder="Enter your name"
//             required
//           />

//           <label>Email Address</label>
//           <input
//             type="email"
//             name="email"
//             placeholder="Enter your email"
//             required
//           />

//           <label>Required Service</label>
//           <select name="service" required defaultValue="">
//             <option value="" disabled>
//               Select a service
//             </option>
//             <option>Drone Survey</option>
//             <option>LiDAR Survey</option>
//             <option>3D Mapping</option>
//             <option>Digital Twin</option>
//             <option>GIS Solutions</option>
//           </select>

//           <label>Project Details</label>
//           <textarea
//             name="message"
//             placeholder="Describe your project"
//             rows="5"
//             required
//           />

//           <button type="submit" className="primary-button">
//             Request a Demo →
//           </button>
//         </form>

//         <div className="contact-info">
//           <h2>Contact Information</h2>

//           <p>
//             <strong>Email:</strong><br />
//             sales@oqlo.ai
//           </p>

//           <p>
//             <strong>Company:</strong><br />
//             IQLONE Technologies Private Limited
//           </p>

//           <p>
//             <strong>Location:</strong><br />
//             Plot No. 1293/A, Road No. 63, Jubilee Hills, Hyderabad,
//             Telangana, India.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default Contact;


