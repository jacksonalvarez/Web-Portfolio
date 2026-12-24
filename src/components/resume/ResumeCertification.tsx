import { profile } from "@/content/profile";

export function ResumeCertification() {
  const cert = profile.certification;

  return (
    <div className="resume-cert">
      <h3 className="resume-role">{cert.name}</h3>
      <p>
        {cert.issuer} · Issued {cert.issued} · Valid through {cert.validThrough}
      </p>
      <p>
        Verify at <a href={cert.verificationUrl}>{cert.verificationUrl}</a> with
        validation code {cert.validationCode}.
      </p>
    </div>
  );
}
