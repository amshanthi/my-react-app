import resumeIcon from "../Assets/resume.jpg";
export function Contact() {
  return (
    <section className="flex flex-col  bg-primary px-5 py-32  " id="contact">
      <div className="flex flex-col items-center text-white ">
        <h1 className="text-4xl border-b-4 border-secondary mb-5 w-[130px] font-bold">
          Contact
        </h1>
        <p className="pb-5">
          if you want to discuss more to detail please Contact me.
        </p>
        <p className="py-2">
          <span className="font-bold ">Email-id</span> shanthia78@gmail.com
        </p>
        <p className="py-2">
          <span className="font-bold ">Phone no </span>
          9876543210
        </p>
      </div>
    </section>
  );
}
