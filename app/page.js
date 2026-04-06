import Image from "next/image";

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Isabella Campion</h1>
        <p className="text-sm text-gray-500 mb-1">
          Tampa, Florida | 561-510-5689 | <a href="mailto:imc091196@icloud.com" className="text-blue-600 underline">imc091196@icloud.com</a>
        </p>
        <p className="text-sm text-gray-500">
          <a href="https://www.linkedin.com/in/isabella-campionusf" className="text-blue-600 underline">
            www.linkedin.com/in/isabella-campionusf
          </a>
        </p>
      </header>

      {/* Summary */}
      <section className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 uppercase tracking-wide">Summary</h2>
        <p className="text-gray-700">
          I’m currently pursuing a Business Analytics and Information Systems degree at the University of South Florida. I bring experience across hospitality and corporate environments, including a recent internship at a healthcare investment and management firm where I supported HR, accounting, and revenue cycle teams using systems like Paycom and iSolved. Previously, I developed strong organizational and leadership skills as a lead hostess at Bonefish Grill, a volunteer director of my high school’s blood drive, and through project work with Florida Power and Light. I hold certifications in Word, PowerPoint, and Excel, and was a graduate of the Finance Academy at William T. Dwyer High School.
        </p>
      </section>

      {/* Work Experience */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4 uppercase tracking-wide">Work Experience</h2>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">Summer Intern – PureHealth Corporate Office</h3>
          <p className="text-sm text-gray-500 mb-2">May 2025 - August 2025</p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Supported HR, accounting, and revenue cycle departments in daily operations</li>
            <li>Utilized systems such as Paycom and iSolved to assist with auditing, job posting edits, and employee records</li>
            <li>Collaborated with HR on hotline tracking, turnover and tenure analysis, and recruiting support</li>
            <li>Gained exposure to corporate-level operations, healthcare investments, and compliance processes</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">One Blood</h3>
          <p className="text-sm text-gray-500 mb-2">September 2023 - March 2024</p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Convincing 20+ students per shift to sign up for the blood drive</li>
            <li>Lead optimal scheduling of donors to allow for maximal participation around class scheduling</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">Florida Power and Light Project</h3>
          <p className="text-sm text-gray-500 mb-2">January 2023 - April 2023</p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Managed project budget, ensuring cost-effective allocation of resources for development of a solar panel field</li>
            <li>Resolved challenges related to land use, environmental concerns, and logistics</li>
          </ul>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-gray-900">Bonefish Grill – Hostess and Busser</h3>
          <p className="text-sm text-gray-500 mb-2">July 2023 - February 2024</p>
          <ul className="list-disc list-inside text-gray-700">
            <li>Learned to work in high-paced environments while maintaining organizational skills</li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 uppercase tracking-wide">Education</h2>
        <ul className="text-gray-700 list-disc list-inside">
          <li>
            University of South Florida | 2024 - (expected graduation) 2027<br />
            Major: Business Analytics and Information Systems, Muma College of Business
          </li>
          <li>
            William T. Dwyer High School | 3.4 GPA & Academy of Finance Program | 2020 – 2024
          </li>
        </ul>
      </section>

      {/* Achievements & Certificates */}
      <section className="mb-6 border-t border-gray-200 pt-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2 uppercase tracking-wide">Achievements & Certificates</h2>
        <ul className="text-gray-700 list-disc list-inside">
          <li>Word Certificate – 2021</li>
          <li>PowerPoint Certificate – 2021</li>
          <li>Excel Certificate – 2021</li>
        </ul>
      </section>
    </main>
  );
}
