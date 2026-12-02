import PageHero from '../components/PageHero.jsx';

export default function ContactUs() {
  return (
    <div>
      <PageHero title="Contact Us" />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h3 className="mb-6 text-2xl">Get in touch with us</h3>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h5 className="mb-2 font-semibold">Location</h5>
            <p>
              CSI St. Mark&rsquo;s Church
              <br />
              # 212, Velachery Main Road,
              <br />
              Selaiyur, Chennai &ndash; 600073.
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Pastor</h3>
            <p>
              Rev. Francis GSM
              <br />
              +91 9150611667
            </p>
            <h3 className="mt-4 font-semibold">Sexton</h3>
            <p>
              Mr. Chakravorthy
              <br />
              +91 9573813494
            </p>
          </div>
          <div>
            <h3 className="font-semibold">Secretary</h3>
            <p>
              Dr. Vivek Samuel
              <br />
              +91 9884455100
            </p>
            <h3 className="mt-4 font-semibold">Treasurer</h3>
            <p>
              Mr. John Benson
              <br />
              +91 9444492767
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <a href="https://www.facebook.com/CSIStMarksChurch" className="rounded-full bg-[#3B5998] p-3 text-white">
            <i className="fa fa-facebook" />
          </a>
          <a href="https://twitter.com/csistmarkschrch" className="rounded-full bg-[#02B0E8] p-3 text-white">
            <i className="fa fa-twitter" />
          </a>
          <a href="https://www.instagram.com/csistmarkschurch" className="rounded-full bg-[#D9CCB9] p-3 text-white">
            <i className="fa fa-instagram" />
          </a>
          <a href="https://www.youtube.com/csistmarkschurchselaiyurchennai" className="rounded-full bg-[#D71619] p-3 text-white">
            <i className="fa fa-youtube-play" />
          </a>
        </div>
      </section>
    </div>
  );
}
