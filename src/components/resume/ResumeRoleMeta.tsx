export function ResumeRoleMeta({
  organization,
  location,
  period,
}: {
  organization: string;
  location: string;
  period: string;
}) {
  return (
    <p className="resume-role-meta">
      {organization}, {location} · {period}
    </p>
  );
}
