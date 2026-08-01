import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          Final-year Aerospace Engineering student at IIEST Shibpur with
          hands-on experience in Python, full-stack development (Flask,
          SQLite), numerical computing, and engineering simulation (SolidWorks,
          ANSYS, MATLAB). Currently researching gearbox modeling as an R&amp;D
          Intern at DRDO. Strong foundation in Data Structures &amp; Algorithms,
          reinforced by certifications in AI, Data Science, and Cybersecurity.
          Passionate about applying engineering rigor to real-world software
          and AI/ML problems.
        </p>

        <div className="about-extra">
          <h4 className="title-small">Certifications</h4>
          <ul>
            <li><strong>Cisco Networking Academy:</strong> Introduction to Modern AI, Introduction to Cybersecurity, Introduction to Data Science, Python Essentials 1</li>
            <li><strong>MathWorks:</strong> Image Segmentation and Analysis in MATLAB</li>
            <li><strong>LinkedIn Learning:</strong> Video Editing Fundamentals</li>
          </ul>

          <h4 className="title-small">Achievements</h4>
          <ul>
            <li>Selected for the <strong>Reliance Foundation Undergraduate Scholarship (2023-24)</strong>, ranking among the top 5,000 students from over 58,000 applicants nationwide.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
