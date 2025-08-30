interface RawImgProps {
  image: string;
  alt?: string;
  width?: string | number;
  loading?: "lazy" | "eager";
  css?: React.CSSProperties;
}

export function RawImg({ image, alt = "", width, loading = "lazy", css }: RawImgProps) {
  return (
    <img
      src={image}
      alt={alt}
      width={width}
      loading={loading}
      style={{
        maxWidth: "100%",
        height: "auto",
        ...css
      }}
    />
  );
}
