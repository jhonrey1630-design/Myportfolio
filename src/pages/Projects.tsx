import ProjectCard from "../components/ProjectCard";
function Projects(){
  return (
    <main>
      <h1>Projects</h1>

      <ProjectCard
            title="TaskMate"
            description="Helps students organize assignments, study schedules, and track deadlines"
            tech="Sketch, Wireframe, UI Mockup"
        />
      <ProjectCard
            title="SmartAccess"
            description="Group project for secure account login, registration, and user authentication"
            tech="React, Firebase Hosting"
        />
     <ProjectCard
            title="StudySpace"
            description="Student-focused landing page for organizing subjects, tasks, and study tools"
            tech="HTML, CSS, HCI Wireframe"
        />
    </main>
  );
}

export default Projects;