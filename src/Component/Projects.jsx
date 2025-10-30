import image1 from "../Assets/img-1.jpg";
import image2 from "../Assets/img-2.jpg";
import image3 from "../Assets/img-3.jpg";

export function Projects() {
  const config = {
    projects: [
      {
        image: image1,
        description: "This is my first project",
        link: "https://www.google.com/",
      },
      {
        image: image2,
        description: "This is my second project",
        link: "https://www.facebook.com/",
      },
      {
        image: image3,
        description: "This is my third project",
        link: "https://chatgpt.com/",
      },
    ],
  };
  return (
    <section
      className="flex flex-col py-20 px-5 justify-center bg-primary text-white"
      id="projects"
    >
      <div className="w-full ">
        <div className="flex flex-col justify-center px-10 py-5">
          <h1 className="text-4xl border-b-4 border-secondary mb-5 w-[135px] font-bold">
            Projects
          </h1>
          <p className=" ">
            i have these my projects.reactjs and tailwindcss for begineer
            friendly. receipe,todo list,ecommerce
          </p>
        </div>
      </div>
      <div className="w-full ">
        <div className="flex flex-col md:flex-row px-10 gap-5">
          {config.projects.map((item) => {
            return (
              <div className="relative" key={item.image}>
                <img className="h-[300px] w-[400px]" src={item.image}></img>
                <div className="project_decor  ">
                  <p className="text-center px-5 py-5">{item.description}</p>
                  <div className="flex justify-center">
                    <a
                      href={item.link}
                      target="_blank"
                      className=" w-[200px] text-center button  "
                    >
                      View Projects
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
