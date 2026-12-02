import PageHero from '../components/PageHero.jsx';

const rows = [
  ['1989 - 1990', 'Mr. Joshua Arthur Israel Singh', 'Mr. S.David Franklin'],
  ['1990 - 1994', 'Mr. A.M.Moses', 'Mr. S.David Franklin'],
  ['1994 - 1995', 'Mr. A.M.Moses', 'Mr. S.Stanley Roy'],
  ['1995 - 1997', 'Mr. C.Yesudoss', 'Mr. S.Stanley Roy'],
  ['1997 - 1999', 'Mr. R.M.Solomon', 'Mr. S.Stanley Roy'],
  ['1999 - 2001', 'Mr. C.Yesudoss', 'Mr. V.A.John'],
  ['2001 - 2003', 'Mr. Stephen Durairaj', 'Mr. V.A.John'],
  ['2003 - 2005', 'Mr. C.Yesudoss', 'Mr. V.A.John'],
  ['2005 - 2007', 'Mr. C.Yesudoss', 'Mr. D.Davidson'],
  ['2007 - 2009', 'Mr. Stephen Durairaj', 'Mr. V.A.John'],
  ['2009 - 2011', 'Mr. C.J.Sunderraj', 'Mr. D.Davidson'],
  ['2011 - 2013', 'Prof. Julius Rajendran', 'Mr. R.John Benson'],
  ['2013 - 2015', 'Prof. Julius Rajendran', 'Dr. Leena Michael'],
  ['2015 - 2017', 'Mr.S. David Franklin', 'Mr. R.John Benson'],
  ['2017 - 2021', 'Mr.S. David Franklin', 'Mr. Robins JJ Welington'],
  ['2021 - Till Now', 'Dr. Vivek Samuel', 'Mr. R.John Benson'],
];

export default function SecretaryTreasurerRollCall() {
  return (
    <div>
      <PageHero title="Secretary Treasurer Roll Call" />
      <section className="mx-auto max-w-6xl overflow-x-auto px-4 py-14">
        <table className="w-full min-w-[500px] border-collapse border text-sm">
          <thead>
            <tr className="bg-theme text-white">
              <th className="border px-4 py-2">SL.No</th>
              <th className="border px-4 py-2">Year</th>
              <th className="border px-4 py-2">Secretary</th>
              <th className="border px-4 py-2">Treasurer</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="border px-4 py-2 text-center">{i + 1}</td>
                <td className="border px-4 py-2">{r[0]}</td>
                <td className="border px-4 py-2">{r[1]}</td>
                <td className="border px-4 py-2">{r[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
