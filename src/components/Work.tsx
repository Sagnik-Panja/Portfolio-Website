import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
  let translateX: number = 0;

  function setTranslateX() {
    const box = document.getElementsByClassName("work-box");
    const rectLeft = document
      .querySelector(".work-container")!
      .getBoundingClientRect().left;
    const rect = box[0].getBoundingClientRect();
    const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
    let padding: number =
      parseInt(window.getComputedStyle(box[0]).padding) / 2;
    translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
  }

  setTranslateX();

  let timeline = gsap.timeline({
    scrollTrigger: {
      trigger: ".work-section",
      start: "top top",
      end: `+=${translateX}`, // Use actual scroll width
      scrub: true,
      pin: true,
      id: "work",
    },
  });

  timeline.to(".work-flex", {
    x: -translateX,
    ease: "none",
  });

  // Clean up (optional, good practice)
  return () => {
    timeline.kill();
    ScrollTrigger.getById("work")?.kill();
  };
}, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>01</h3>
                <div>
                  <h4>Hotel Management System</h4>
                  <p>Full-Stack Web App</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Flask, SQLite, Python, RESTful APIs, Admin Auth</p>
            </div>
            <WorkImage image="/images/hotel_management.jpg.png" alt="Hotel Management System" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>02</h3>
                <div>
                  <h4>BWB Aircraft Analysis</h4>
                  <p>Academic Research</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Aerodynamics, MATLAB, CFD, Performance Analysis</p>
            </div>
            <WorkImage image="/images/bwb_aircraft.jpg.png" alt="BWB Aircraft Performance Analysis" />
          </div>
          <div className="work-box">
            <div className="work-info">
              <div className="work-title">
                <h3>03</h3>
                <div>
                  <h4>Introduction to Experiments in Flight</h4>
                  <p>IIT Kanpur</p>
                </div>
              </div>
              <h4>Tools and features</h4>
              <p>Aerodynamics, Flight Instruments, CG Estimation, Stability Analysis, Aircraft Design</p>
            </div>
            <WorkImage image="/images/experiments_in_flight.jpg.png" alt="Introduction to Experiments in Flight" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
