import { useEffect, useState } from "react";
import "../styles/asset-image.css";

type Props = {
  src: string;
  alt: string;
  fallback: string;
  aspect?: string; // "16/10", "4/3", "1/1"
  fit?: "cover" | "contain";
  eager?: boolean;
  className?: string;
};

export default function AssetImage({ src, alt, fallback, aspect = "16/10", fit = "cover", eager = false, className = "" }: Props) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <div className={`asset-frame ${className}`.trim()} style={{ aspectRatio: aspect }}>
      {failed ? (
        <div className="asset-placeholder" role="img" aria-label={alt}>{fallback}</div>
      ) : (
        <img
          src={src} alt={alt}
          loading={eager ? "eager" : "lazy"} decoding="async"
          style={{ objectFit: fit }}
          onError={() => {
            if (import.meta.env.DEV) console.warn(`[assets] missing: ${src}`);
            setFailed(true);
          }}
        />
      )}
    </div>
  );
}
