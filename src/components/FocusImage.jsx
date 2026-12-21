import Img from './Img';

// Scroll-driven "focus pull": the photo starts soft and reaches full sharpness as it crosses the viewport.
// Pure CSS (animation-timeline: view()), enabled only where supported and when motion is allowed; otherwise the image is simply sharp.
export default function FocusImage({ name, alt, caption, sizes = '(max-width: 900px) 100vw, 560px' }) {
  return (
    <figure className="wz-focus">
      <div className="wz-focus-frame">
        <Img name={name} alt={alt} sizes={sizes} />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
