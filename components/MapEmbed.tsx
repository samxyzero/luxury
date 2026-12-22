interface MapEmbedProps {
  embedUrl: string;
  title: string;
}

/**
 * Google's map, hung like a print: on a mat, warmed a little toward the paper
 * so its greens and blues don't shout. Loaded only when scrolled near.
 */
export default function MapEmbed({ embedUrl, title }: MapEmbedProps) {
  return (
    <figure className="mat">
      <iframe
        src={embedUrl}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="photo block aspect-4/3 w-full border-0"
      />
    </figure>
  );
}
