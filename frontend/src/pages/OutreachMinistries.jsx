import PageHero from '../components/PageHero.jsx';

export default function OutreachMinistries() {
  return (
    <div>
      <PageHero title="Out Reach Ministries" />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-14">
        <div>
          <h2 className="mb-2 text-xl font-light">Medical Camp</h2>
          <p>
            The church has been continuously organising the medical camp at remote villages for
            various treatments with below specialized skilled doctors.
          </p>
          <ul className="ml-5 mt-3 list-disc space-y-1">
            <li>Orthopaedic</li>
            <li>Paediatrician</li>
            <li>Gynaecologist</li>
            <li>Dermatologist</li>
            <li>Diabetilogist</li>
            <li>Orthologist</li>
            <li>General medicine</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-2 text-xl font-light">Poor Students</h2>
          <p>
            Student education support provided to poor students in the month of July every year.
            The financial assistance given to the students to pay their fee to continue education.
          </p>
        </div>
      </section>
    </div>
  );
}
