import { ResumeCertification } from "@/components/resume/ResumeCertification";
import { ResumeContact } from "@/components/resume/ResumeContact";
import { ResumeRoleMeta } from "@/components/resume/ResumeRoleMeta";
import {
  capabilityGroups,
  detailedResumeProjects,
  profile,
  resumeExperience,
  resumeSkills,
} from "@/content/profile";

const operatingModes =
  capabilityGroups.find((group) => group.id === "operating")?.items ?? [];

export function DetailedResume() {
  return (
    <article className="resume-sheet resume-sheet-detailed">
      <header className="resume-header">
        <h1>{profile.name}</h1>
        <p className="resume-title">{profile.resumeTitleDetailed}</p>
        <p className="resume-path">
          Current role: Product Support Engineer at Everblue
        </p>
        <ResumeContact />
      </header>

      <section>
        <h2 className="resume-heading">Summary</h2>
        <p>{profile.resumeSummaryDetailed}</p>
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
            {item.detailed.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </section>

      <section>
        <h2 className="resume-heading">Projects</h2>
        {detailedResumeProjects.map((project) => (
          <div key={project.slug} className="resume-role-block">
            <h3 className="resume-role">{project.name}</h3>
            <p className="resume-stack">{project.technologies.join(" · ")}</p>
            <p>{project.resumeDetail}</p>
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
          period={profile.education.completedLong}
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
        <p>
          <strong>Also used:</strong> {resumeSkills.alsoUsed}
        </p>
        <p>
          <strong>Operating modes:</strong> {operatingModes.join(", ")}
        </p>
      </section>
    </article>
  );
}
