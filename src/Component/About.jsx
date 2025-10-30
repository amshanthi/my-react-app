import aboutImage from "../Assets/img-3.jpg";
export function About() {
  return (
    <section
      className="flex flex-col md:flex-row bg-secondary px-5 py-20 "
      id="about"
    >
      <div className="md:w-1/2 py-5 px-20 ">
        <img src={aboutImage}></img>
      </div>
      <div className="md:w-1/2  flex justify-center ">
        <div className="flex flex-col justify-center  text-white">
          <h1 className="text-4xl border-b-4 border-primary mb-5 w-[170px] font-bold">
            About Me
          </h1>
          <p className="pb-6">
            I can create a complete ReactJS learning and reference document for
            you, covering everything from beginner to advanced topics, including
            explanations, examples, best practices, and references. I can also
            structure it in a PDF-ready format.
          </p>
          <p className="pb-5">
            ReactJS, JavaScript (ES6), HTML5, CSS3, Tailwind CSS, Bootstrap,
            Redux Toolkit, Context API, React Router, Axios, Formik, React Hook
            Form, REST API Integration, Git, GitHub, Netlify, Vercel.
          </p>
          <p className="">
            Node.js, Express.js, REST API, MongoDB, MySQL, Mongoose.
          </p>
        </div>
      </div>
    </section>
  );
}
