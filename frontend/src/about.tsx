import React from 'react';
import './styles/About.css';
import Header from './components/Header';
import Footer from './components/Footer';

const About: React.FC = () => {
  return (
    <div className="App">
      <Header />
      <main className="about-container">
        <section className="about-intro">
          <h2>About the Community Reporting App</h2>
          <p>
            The Community Reporting App is a digital platform designed to empower local citizens
            by making it easy to report issues, share concerns, and contribute to the improvement
            of their communities.
          </p>
        </section>

        <section className="about-benefits">
          <h3>How It Helps the Community</h3>
          <ul>
            <li><strong>Encourages Citizen Participation:</strong> Residents can actively engage in improving their neighborhoods by reporting issues directly through the app.</li>
            <li><strong>Faster Problem Solving:</strong> Reports can be accessed by relevant authorities, leading to quicker response and resolution times.</li>
            <li><strong>Transparency and Accountability:</strong> Promotes visible tracking of issues and holds service providers accountable.</li>
            <li><strong>Improved Safety and Cleanliness:</strong> Early reporting helps maintain a safer, cleaner environment.</li>
            <li><strong>Community Awareness:</strong> Allows residents to stay informed about local concerns and foster shared responsibility.</li>
            <li><strong>Data for Better Decisions:</strong> Helps authorities identify trends and make more informed service decisions.</li>
          </ul>
        </section>

        <section className="about-process">
          <h3>How the App Works</h3>
          <ol>
            <li><strong>Submit a Report:</strong> Provide all the required documents and issue details.</li>
            <li><strong>Status: Submitted</strong> – Your report has been sent to the relevant admin.</li>
            <li><strong>Status: Assigned Technician</strong> – A technician has been assigned to your report.</li>
            <li><strong>Status: Fixing</strong> – The technician is currently addressing the issue.</li>
            <li><strong>Status: Resolved</strong> – The issue has been successfully resolved.</li>
          </ol>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
