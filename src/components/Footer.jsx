import githubfooter from "../assets/githubfooter.png";
import linkedin from "../assets/linkedin.png";
import facebook from "../assets/facebook.png";
import insta from "../assets/insta.png";
import email from "../assets/email.png";
const Footer = () => {
  return (
    <div>
      <footer className="bg-indigo-600 text-white py-16 z-50">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h4 className="text-xl font-semibold">
              Crafted with care by Ankita Ray
            </h4>
            <p className="mt-2 text-md">
              Empowering your journey with every step – explore, discover, and
              create with us.
            </p>
          </div>
          <div className="text-center md:text-right flex gap-4">
            <a href="https://github.com/Ankita18102" target="_blank">
              <img src={githubfooter} alt="github" className="w-10"></img>
            </a>
            <a
              href="https://www.linkedin.com/in/ankita-ray-6248301b2/"
              target="_blank"
            >
              <img src={linkedin} alt="linkedin" className="w-10"></img>
            </a>
            <a
              href="https://www.facebook.com/ankita.ray.7927408/"
              target="_blank"
            >
              <img src={facebook} alt="facebook" className="w-10"></img>
            </a>
            <a href="https://www.instagram.com/_.ankita_ray._/" target="_blank">
              <img src={insta} alt="insta" className="w-10"></img>
            </a>
            <a href="mailto:ankita.kayra@gmail.com">
              <img src={email} alt="email" className="w-10"></img>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
