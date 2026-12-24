import { ResumeCertification } from "@/components/resume/ResumeCertification";
import { ResumeContact } from "@/components/resume/ResumeContact";
import { ResumeRoleMeta } from "@/components/resume/ResumeRoleMeta";
import {
  profile,
  resumeExperience,
  resumeProjects,
  resumeSkills,
} from "@/content/profile";

export function HighLevelResume() {
  return (
    <article className="resume-sheet">
      <header className="resume-header">
        <h1>{profile.name}</h1>
        <p className="resume-title">{profile.resumeTitle}</p>
        <p className="resume-path">
          Current role: Product Support Engineer at Everblue
        </p>
        <ResumeContact />
      </header>

      <section>
        <h2 className="resume-heading">Summary</h2>
        <p>{profile.resumeSummary}</p>
      </section>

      <section>
        <h2 className="resume-heading">Experience</h2>
        {resumeExperience.map((item) => (
          <div key={item.id} className="resume-role-block">
            <h3 className="resume-role">{item.role}</h3>
            <ResumeRoleMeta
              organization={item.organization}
              location={item.location}
              period={item.period}
            />
            <ul>
              {item.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2 className="resume-heading">Projects</h2>
        {resumeProjects.map((project) => (
          <div key={project.slug} className="resume-role-block">
            <h3 className="resume-role">
              {project.name}
              {project.resumeStack ? ` (${project.resumeStack})` : ""}
            </h3>
            <p>{project.resumeLine}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="resume-heading">Education</h2>
        <h3 className="resume-role">
          {profile.education.degree}, {profile.education.minor}
        </h3>
        <ResumeRoleMeta
          organization={profile.education.school}
          location={profile.education.location}
          period={profile.education.completed}
        />
      </section>

      <section>
        <h2 className="resume-heading">Certification</h2>
        <ResumeCertification />
      </section>

      <section>
        <h2 className="resume-heading">Technical Skills</h2>
        <p>
          <strong>Languages:</strong> {resumeSkills.languages}
        </p>
        <p>
          <strong>Frameworks and tools:</strong> {resumeSkills.frameworks}
        </p>
      </section>
    </article>
  );
}
