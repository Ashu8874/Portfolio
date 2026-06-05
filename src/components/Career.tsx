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
                <h4>MERN Full Stack Developer Intern</h4>
                <h5>GISUL</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Building scalable web applications with MongoDB, Express.js, React.js,
              Next.js, and Node.js while integrating AI-powered workflows into product
              features. Focused on shipping full stack interfaces, API-backed services,
              and automation that improves user experience and system efficiency.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Development Engineer Intern</h4>
              <h5>Bluestock</h5>
            </div>
            <h3>2025</h3>
            </div>
            <p>
              Built RESTful APIs and data-processing services for production use,
              applying optimized schema design for high-volume transactional workloads.
              Integrated Redis-based caching and reusable backend patterns to improve
              response times and reduce database load.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Student</h4>
                <h5>Greater Noida Institute of Technology</h5>
              </div>
              <h3>2022-26</h3>
            </div>
            <p>
              Bachelor of Technology in Computer Science and Engineering with a 
              GPA of 8.0/10. Building a strong foundation in data structures,
              algorithms, software engineering principles, and full stack product
              development. Solved 400+ DSA problems on LeetCode and earned 10+ badges
              on HackerRank.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
