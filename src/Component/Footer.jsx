import resumeIcon from "../Assets/resume.jpg";
export function Footer() {
  return (
    <div className="bg-secondary py-5 text-center text-white" id="footer">
      @created {new Date().getFullYear()} by shanthi using reactjs and
      tailwindcss.
    </div>
  );
}
