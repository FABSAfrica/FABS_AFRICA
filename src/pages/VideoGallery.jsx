import MediaGallery from "../components/MediaGallery";
import { videos } from "../data/media";

export default function PhotoGallery() {
  return (
    <>
      <section className="border-b bg-stone-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          {/* <p className="text-sm font-semibold text-red-900">Resources</p> */}
          <h1 className="font-display text-5xl font-bold text-ink">Video Gallery</h1>
          <p className="mt-4 text-stone-600">Moments from the summit.</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <MediaGallery items={videos} />
      </section>
    </>
  );
}