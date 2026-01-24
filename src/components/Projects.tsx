type Project = {
  title: string;
  description: string;
};

const projects: Project[] = [
  {
    title: "DNA Ops",
    description: "Supply chain management system using Laravel & React",
  },
  {
    title: "Reporting Central",
    description: "Multi-client reporting system built with Laravel",
  },
];

const Projects: React.FC = () => {
  return (
    <section style={{ padding: "20px" }}>
      <h2>Projects</h2>
      {projects.map((project, index) => (
        <div key={index}>
          <h4>{project.title}</h4>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
};

export default Projects;
