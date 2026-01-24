const skills: string[] = [
  "React.js",
  "TypeScript",
  "JavaScript",
  "Laravel",
  "HTML & CSS",
  "Git",
];

const Skills: React.FC = () => {
  return (
    <section style={{ padding: "20px" }}>
      <h2>Skills</h2>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  );
};

export default Skills;
