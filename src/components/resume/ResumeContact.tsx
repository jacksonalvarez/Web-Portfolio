import { profile } from "@/content/profile";

export function ResumeContact() {
  return (
    <address className="resume-contact not-italic">
      <p>
        {profile.location}
        {" · "}
        <a href={`tel:${profile.phone.replace(/-/g, "")}`}>{profile.phone}</a>
        {" · "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
      <p>
        <a href={profile.website}>{profile.websiteLabel}</a>
        {" · "}
        <a href={`https://github.com/${profile.github}`}>
          github.com/{profile.github}
        </a>
      </p>
    </address>
  );
}
