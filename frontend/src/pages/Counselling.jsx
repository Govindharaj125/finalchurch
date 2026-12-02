import PageHero from '../components/PageHero.jsx';

export default function Counselling() {
  return (
    <div>
      <PageHero title="Counselling" />
      <section className="mx-auto max-w-6xl space-y-6 px-4 py-14">
        <h2 className="text-xl font-light">Mark&rsquo;s Christian Church Counselling Centre</h2>
        <p>
          Mark&rsquo;s Christian Church Counselling Centre (MCCCC) was started in the month of
          February 2012. Pre-marital counselling, Post marital counselling, Legal counselling and
          Medical counselling are done based on the needs of the people. The counselling session
          are done based on appointments.
        </p>
        <p>
          <b>Revd. G. Francis Gnanasundaramani</b>
          <br />
          Counsellor for the Pre and Post Marital Counselling.
        </p>
        <p>
          <b>Advocate Prabahar and Advocate Uthra.</b>
          <br />
          The Legal Counselling team
        </p>
        <p>
          <b>Dr Sylvia Anandakumari and Dr. Sathyaseelan</b>
          <br />
          The Medical Counselling team
        </p>
      </section>
    </div>
  );
}
