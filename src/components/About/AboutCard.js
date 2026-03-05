import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Mahkamov Muhannaddiyor</span>{" "}
            from <span className="purple">Fergana, Uzbekistan</span>.
           <span className="purple"> "Junior by title, lifelong learner by nature. Passionate about writing clean code and solving real-world problems."</span>
            "Code is more than just syntax; it's a problem-solving tool. I transform complex ideas into clean, efficient, and user-friendly digital solutions."
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games 🎮
            </li>
            <li className="about-activity">
              <ImPointRight /> Writing Tech Blogs ✍️
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling and Exploring New Places 🌍
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Strive to build things that make a difference!"{" "}
          </p>
          <footer className="blockquote-footer">mhkmv</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
