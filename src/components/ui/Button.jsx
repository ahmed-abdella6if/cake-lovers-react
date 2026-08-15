export default function Button({ href, variant = 'primary', style, children, ...rest }) {
  const className = `btn ${variant === 'primary' ? 'btn-primary' : 'btn-ghost'}`;
  return (
    <a href={href} className={className} style={style} {...rest}>
      {children}
    </a>
  );
}
