import PageHero from '../components/PageHero.jsx';

function MemberCard({ img, name }) {
  return (
    <div className="text-center">
      <img src={img} alt={name} className="mx-auto mb-3 w-full max-w-[200px]" />
      <h3 className="text-lg font-semibold">{name}</h3>
    </div>
  );
}

const men = [
  { img: '/frontend/images/pcmember/Vivek.jpg', name: 'Dr. Vivek Samuel' },
  { img: '/frontend/images/pcmember/Benson.jpg', name: 'Mr. John Benson' },
  { img: '/frontend/images/pcmember/Davidson.jpg', name: 'Mr. D. Davidson' },
  { img: '/frontend/images/pcmember/Dhas.jpg', name: 'Mrs. K. Dhas' },
  { img: '/frontend/images/pcmember/Miestan.jpg', name: 'Mr. J. Miestan' },
  { img: '/frontend/images/pcmember/RD.jpg', name: 'Mr. R. Davidson' },
];

const women = [
  { img: '/frontend/images/pcmember/Jeyasuda.jpg', name: 'Mrs. Jeyasuda' },
  { img: '/frontend/images/pcmember/Latha.jpg', name: 'Mrs. Latha' },
  { img: '/frontend/images/pcmember/Helen.jpg', name: 'Mrs. Helen' },
  { img: '/frontend/images/pcmember/Vimala.jpg', name: 'Mrs. Vimala' },
];

const youth = [
  { img: '/frontend/images/pcmember/Jeff.jpg', name: 'Mr. Jefferson' },
  { img: '/frontend/images/pcmember/Martin.jpg', name: 'Mr. Martin' },
  { img: '/frontend/images/pcmember/Shakeena.jpg', name: 'Ms. Shakeena' },
  { img: '/frontend/images/pcmember/Titus.jpg', name: 'Mr. Sam Titus' },
];

export default function PcMembers() {
  return (
    <div>
      <PageHero title="PC Members" />
      <section className="mx-auto max-w-6xl space-y-12 px-4 py-14">
        <div>
          <h2 className="mb-6 text-2xl font-light">Chairman</h2>
          <div className="mx-auto max-w-[220px]">
            <MemberCard img="/frontend/images/1.jpg" name="Revd. G. Francis Gnanasundaramani" />
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-light">Men</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {men.map((m) => <MemberCard key={m.name} {...m} />)}
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-light">Women</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {women.map((m) => <MemberCard key={m.name} {...m} />)}
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-light">Youth</h2>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {youth.map((m) => <MemberCard key={m.name} {...m} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
