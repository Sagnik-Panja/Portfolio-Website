import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content Creator</h4>
                <h5>YouTube | @QRIOSITY-h4z</h5>
              </div>
              <h3>JAN 2026</h3>
            </div>
            <p>
              Built and grew a YouTube channel to 2,000+ subscribers and 5M+
              total views. Scripted, filmed, and edited original video content
              end-to-end.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Introduction to Experiments in Flight</h4>
                <h5>Indian Institute of Technology, Kanpur</h5>
              </div>
              <h3>MAR 2026</h3>
            </div>
            <div className="career-desc">
              <ul>
                <li>Conducted aircraft familiarization studies on multiple platforms including Cessna 206H, Hansa 003, Pipistrel Sinus 912, Piper Saratoga, and Piper Super Cub.</li>
                <li>Analyzed flight instruments and their working principles.</li>
                <li>Performed control surface calibration experiments by correlating deflection angles with sensor voltage outputs.</li>
                <li>Estimated Center of Gravity (CG) variations using real aircraft loading conditions.</li>
                <li>Derived drag polar characteristics of Cessna 206H through flight data in cruise and climb configurations.</li>
                <li>Determined the neutral point and longitudinal stability parameters using experimental flight test data.</li>
                <li>Gained hands-on exposure to 6-cylinder horizontally opposed aircraft engines.</li>
              </ul>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Research &amp; Development Intern</h4>
                <h5>DRDO, Ministry of Defence, Govt. of India</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Researching Planetary Gear Systems and modeling a Torque Divider
              Gearbox using CAD modeling and numerical simulation at DRDO, Pune.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech - Aerospace Engineering</h4>
                <h5>IIEST Shibpur</h5>
              </div>
              <h3>2027</h3>
            </div>
            <p>
              CGPA: 7.26 (after 6 semesters). Final-year Aerospace Engineering
              student.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class XII (CBSE)</h4>
                <h5>Hem Sheela Model School</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Percentage: 89%. Science stream.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Class X (ICSE)</h4>
                <h5>St. Michael’s School</h5>
              </div>
              <h3>2020</h3>
            </div>
            <p>
              Percentage: 95%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
