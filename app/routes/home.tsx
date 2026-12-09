import type { Route } from "./+types/home";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "B - Free ATS Resume Checker" },
    { name: "description", content: "Smart free ATS Score for your resume!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/image/bg-main.svg')] bg-cover">
      <section className="main-section">
        <div className="page-heading">
          <h1>Track Your Application and Resume Ratings</h1>
          <h2>Review your submissions and check AI-powered feedback.</h2>
        </div>
      </section>
    </main>
}
