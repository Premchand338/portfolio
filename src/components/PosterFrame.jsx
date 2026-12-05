import { Poster } from "./posters";

export default function PosterFrame({ id, className = "", style, ...rest }) {
  return (
    <div className={`poster-frame ${className}`} style={style} {...rest}>
      <Poster id={id} />
    </div>
  );
}
