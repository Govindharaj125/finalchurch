import PageHero from '../components/PageHero.jsx';

export default function HistoryOfCsi() {
  return (
    <div>
      <PageHero title="History of CSI" />
      <section className="mx-auto max-w-6xl space-y-10 px-4 py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="mb-4 text-2xl font-light">Opening</h2>
            <p>
              The Church of South India is the result of the union of churches of varying
              traditions Anglican, Methodist, Congregational, Presbyterian, and Reformed. It was
              inaugurated in September 1947, after protracted negotiation among the churches
              concerned. Organized into 22 dioceses, each under the spiritual supervision of a
              bishop, the church as a whole is governed by a synod, which elects a moderator
              (presiding bishop) every 2 years. Episcopacy is thus combined with Synodical
              government, and the church explicitly recognizes that Episcopal, Presbyterian, and
              congregational elements are all necessary for the church&rsquo;s life. The
              Scriptures are the ultimate standard of faith and practice. The historic creeds are
              accepted as interpreting the biblical faith, and the sacraments of baptism and the
              Lord&rsquo;s Supper are recognized as of binding obligation.
            </p>
          </div>
          <div>
            <img src="/frontend/images/1-1.jpg" alt="" className="w-full" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <img src="/frontend/images/2-1.jpg" alt="" className="w-full" />
          </div>
          <div className="md:col-span-2">
            <h2 className="mb-4 text-2xl font-light">At the Beginning</h2>
            <p>
              Discussions concerning union had begun at a conference at Tranquebar (now
              Tarangambadi) in 1919, and in 1947, after India attained independence, the union was
              completed. The Church of South India has its own service book and communion service,
              both of which draw from several denominational sources. The union, especially in its
              reconciliation of the Anglican doctrine of apostolic succession with the views of
              other denominations, is often cited as a landmark in the ecumenical movement.
            </p>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-2xl font-light">Formation</h2>
          <p>
            On 27th September 1947, the General council of Church of India, Pakistan, Burma and
            Ceylon, General Assembly of South India United Church and South India Provincial Synod
            of Methodist Church joined together to from the CHURCH OF SOUTH INDIA as the largest
            united national church in India. The continued growth has been further enriched with
            the joining of the churches of Basel Mission and the Anglican Diocese of Nandyal. A
            unique church was born out of the blending of the Episcopal and non &ndash; Episcopal
            traditions as a gift of God to the people of India and as a visible sign of the
            ecclesiastical unity for the universal church.
          </p>
        </div>
      </section>
    </div>
  );
}
