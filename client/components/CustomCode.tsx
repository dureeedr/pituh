interface CustomCodeProps {
  code: string;
  css?: React.CSSProperties;
  [key: string]: any;
}

export function CustomCode({ code, css, ...props }: CustomCodeProps) {
  return (
    <div
      {...props}
      style={css}
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
