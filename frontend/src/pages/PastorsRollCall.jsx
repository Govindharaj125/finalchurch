import PageHero from '../components/PageHero.jsx';

const rows = [
  ['1989 - 1989', 'Rev. Francis soundararaj'],
  ['1989 - 1990', 'Rev. Adam Moses'],
  ['1991 - 1996', 'Rev. Ruban Jayakumar'],
  ['1996 - 2001', 'Rev. Sathyanathan Moses'],
  ['2001 - 2003', 'Rev. Samuel Prabhakar'],
  ['2003 - 2004', 'Rev. Asir Ebenezar'],
  ['2004 - 2005', 'Rev. Paul Jesudhas'],
  ['2005 - 2006', 'Rev. ChandraSekar'],
  ['2006 - 2009', 'Rev. Benjamin Inbaraja'],
  ['2009 - 2014', 'Rev. Paul Francis Ravichandran'],
  ['2014 - 2019', 'Rev. G.Lawrence Jebadoss'],
  ['2016 - 2019', 'Rev. Ruby A.Lawrence'],
  ['2019 (Jun) - 2019 (Nov)', 'Rev. J. Abidananthar'],
  ['2019 (Nov) - 2020 (May)', 'Rev. W.S.J. Richardson'],
  ['2020 - Till Now', 'Revd. Franscis .GSM'],
];

export default function PastorsRollCall() {
  return (
    <div>
      <PageHero title="Pastor's Roll Call" />
      <section className="mx-auto max-w-6xl overflow-x-auto px-4 py-14">
        <table className="w-full min-w-[420px] border-collapse border text-center text-sm">
          <thead>
            <tr className="bg-theme text-white">
              <th className="border px-4 py-2">S.No</th>
              <th className="border px-4 py-2">Year</th>
              <th className="border px-4 py-2">Pastor</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                <td className="border px-4 py-2">{i + 1}</td>
                <td className="border px-4 py-2">{r[0]}</td>
                <td className="border px-4 py-2">{r[1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
