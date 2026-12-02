import PageHero from '../components/PageHero.jsx';

function DataTable({ rows }) {
  return (
    <table className="mb-10 w-full border-collapse overflow-hidden rounded border text-sm">
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
            {row.map((cell, j) => (
              <td key={j} className="border px-4 py-2 align-top">
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Coordinators() {
  return (
    <div>
      <PageHero title="Coordinators" />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="mb-4 text-xl font-light">CO-OPTION AND MDC MEMBERS</h2>
        <DataTable
          rows={[
            ['Presbyter Nomination', 'Mr. Rajasingh / Mr. Jasper Anand'],
            ['MDC Men', 'Mr. K. Dhas (Stand by: Mr. R. Davidson)'],
            ['MDC Youth', 'Ms. Emeema Jasper (Stand by: Miss. Vasantha kumari)'],
          ]}
        />

        <h2 className="mb-4 text-xl font-light">Area Council Members</h2>
        <DataTable
          rows={[
            ['Area Council Men', 'Mr. Ebenezer Samraj (Stand by: Mr. Samraj Kingston)'],
            ['Area Council Women', 'Mrs. Jebakani (Stand by: Mrs. Shanthakumari)'],
          ]}
        />

        <h2 className="mb-4 text-xl font-light">Pastorate Arbitration Board</h2>
        <h4 className="mb-2 font-semibold">Members</h4>
        <DataTable
          rows={[
            ['1', 'Mr. Albert Ponnurangam'],
            ['2', 'Mr. KT. Devaraj'],
            ['3', 'Mr. Durai'],
            ['4', 'Mr. Brem Kumar'],
            ['5', 'Mr. Jacob Sunderraj'],
            ['6', 'Mr. Luminous Jacob'],
            ['7', 'Mrs. Indra Sunderraj'],
          ]}
        />

        <h2 className="mb-4 text-xl font-light">Sunday School</h2>
        <DataTable
          rows={[
            ['Convenor', 'Mrs. Jeyasutha'],
            ['Superintendent', 'Dr. J. Dafni Rose'],
          ]}
        />

        <h2 className="mb-4 text-xl font-light">Fellowship Convenors</h2>
        <DataTable
          rows={[
            ['Elders Fellowship', 'Mr. K. Dhas'],
            ['Men Fellowship', 'Mr. R. Davidson'],
            ['Women Fellowship', 'Mrs. Vimala'],
            ['Youth Fellowship', 'Mr. Rajasingh'],
            ['Young Couple Fellowship', 'Mr. Sam Titus'],
            ['Choir', 'Mr. D. Davidson'],
          ]}
        />

        <h2 className="mb-4 text-xl font-light">Evangelism and Village Ministry</h2>
        <DataTable rows={[['Co-ordinators', 'Dr. Sylvia Anandakumari / Mr. Samraj Kingston']]} />

        <h2 className="mb-4 text-xl font-light">Co-ordinators</h2>
        <DataTable
          rows={[
            ['Young couple Fellowship', 'Mrs & Mr Boaz'],
            ['Elders Fellowship', 'Mr. Wilson Samuel'],
            ['Youth Fellowship', 'Mr. D. Davidson'],
            ['Praise and Worship', 'Mr. Daniel Ponraj / Mr. Samraj Kingston'],
            ['Cottage Prayer', 'Mrs. Christy / Mr. J. Miestalin'],
            ['Thamizh Sangam', 'Prof. Dr. Michael Faraday'],
            ['Eco-Vision', 'Mr. Francis Arumugam'],
            ['Social Concerns', 'Mrs. Kalavathy'],
            ['Parish Hall & Campus Manager', 'Mr. A. Jeevaraj Swamidoss'],
            ['Audio & Visual Systems', 'Mr. J. Miestain / Mr. Richard Solomon'],
            ['Poor Welfare', 'Mrs. Latha Daniel / Mrs. Helen'],
          ]}
        />
      </section>
    </div>
  );
}
