import { Poster } from "./posters";

/**
 * A project's poster: the real product screenshot when there is one (`cover`),
 * otherwise the coded visual from posters.jsx.
 */
export default function PosterFrame({ id, cover, className = "", style, ...rest }) {
  if (cover) {
    return (
      <div className={`poster-frame poster-frame--shot ${className}`} style={style} {...rest}>
        <img src={cover} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
      </div>
    );
  }
  return (
    <div className={`poster-frame ${className}`} style={style} {...rest}>
      <Poster id={id} />
    </div>
  );
}
