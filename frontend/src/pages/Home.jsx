import { useEffect, useState } from 'react';

// All dynamic content (banner images, quote of the day, wedding/birthday
// wishes) comes from the PHP/MySQL backend's /api/home endpoint — see
// ../../../backend/app/Controllers/PageController.php (api_home method).
export default function Home() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/home')
      .then((res) => res.json())
      .then(setData)
      .catch(() => setError(true));
  }, []);

  const banners = data?.banners ?? [];
  const quote = data?.quote ?? '';
  const weddingWishes = data?.weddingWishes ?? [];
  const birthdayWishes = data?.birthdayWishes ?? [];

  return (
    <div>
      {/* Banner slider */}
      <section className="relative h-[320px] overflow-hidden bg-gray-800 sm:h-[420px] md:h-[520px]">
        {banners.length > 0 ? (
          banners.map((b, i) => (
            <img
              key={i}
              src={b.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))
        ) : (
          <div className="flex h-full items-center justify-center text-gray-400">
            {error ? 'Could not load banner images.' : 'Loading banner…'}
          </div>
        )}
      </section>

      {/* Word of the Day / Wedding Wishes / Birthday Wishes — directly under the banner */}
      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-0 md:grid-cols-3">
        <div className="bg-theme p-8 text-white">
          <h2 className="mb-4 text-2xl font-semibold">Word of the Day</h2>
          <p>{quote || 'Loading…'}</p>
        </div>
        <div className="bg-theme-darker2 p-8 text-white">
          <h2 className="mb-4 text-2xl font-semibold">Wedding Wishes</h2>
          <div className="max-h-48 space-y-1 overflow-y-auto">
            {weddingWishes.length > 0 ? (
              weddingWishes.map((name, i) => <p key={i}>{name}</p>)
            ) : (
              <p className="opacity-70">No wedding wishes this month.</p>
            )}
          </div>
        </div>
        <div className="bg-theme-darker3 p-8 text-white">
          <h2 className="mb-4 text-2xl font-semibold">Birthday Wishes</h2>
          <div className="max-h-48 space-y-1 overflow-y-auto">
            {birthdayWishes.length > 0 ? (
              birthdayWishes.map((name, i) => <p key={i}>{name}</p>)
            ) : (
              <p className="opacity-70">No birthday wishes this month.</p>
            )}
          </div>
        </div>
      </section>

      <YouTubeVideos />
    </div>
  );
}

// The old site called the YouTube Data API directly from the PHP view.
// That's reproduced here, client-side, with the same channel ID.
function YouTubeVideos() {
  const [videos, setVideos] = useState(null);
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    const API_KEY = 'AIzaSyDko08qDywCI-BGuNHRG10b9X-Nv0_mgqo';
    const CHANNEL_ID = 'UCiGwVw3dP8rqB_QN-Vs8GwA';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4000);

    fetch(
      `https://www.googleapis.com/youtube/v3/search?order=date&part=snippet&channelId=${CHANNEL_ID}&maxResults=10&key=${API_KEY}`,
      { signal: controller.signal },
    )
      .then((res) => res.json())
      .then((json) => setVideos(json.items ?? []))
      .catch(() => setApiError('Invalid API key or channel ID.'))
      .finally(() => clearTimeout(timeout));

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">Our Videos</h2>
        {videos && videos.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {videos
              .filter((item) => item.id?.videoId)
              .map((item) => (
                <div key={item.id.videoId}>
                  <iframe
                    className="aspect-video w-full"
                    src={`https://www.youtube.com/embed/${item.id.videoId}`}
                    title={item.snippet?.title}
                    allowFullScreen
                  />
                  <p className="mt-2 text-center font-semibold">{item.snippet?.title}</p>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">{apiError || 'Loading videos…'}</p>
        )}
      </div>
    </section>
  );
}
