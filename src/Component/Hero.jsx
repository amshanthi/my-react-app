import { CiMail } from "react-icons/ci";
import { CiLinkedin } from "react-icons/ci";
import { FaGithub } from "react-icons/fa";

import profileImage from "../Assets/profile.JPG";
export function Hero() {
  return (
    <section
      className="flex flex-col md:flex-row px-5 py-32 bg-primary justify-center"
      id="hero"
    >
      <div className="md:w-1/2 flex flex-col">
        <h1 className=" text-white text-5xl font-display">
          Hi, <br />I am
          <span className="text-black "> Shanthi Arunchalam</span>
          <p className="text-2xl">Html5 Developer</p>
        </h1>
        <div className="flex py-10">
          <a href="" className="mr-5  hover:text-white">
            <CiMail size={40} />
          </a>{" "}
          <a href="" className="mr-5 hover:text-white" size={40}>
            <CiLinkedin size={40} />
          </a>
          <a href="" className="  hover:text-white" size={40}>
            <FaGithub size={40} />
          </a>
        </div>
      </div>

      <img className="md:w-1/3 rounded-3xl " src={profileImage}></img>
    </section>
  );
}
