export default function Service({ className, imgSrc, children }) {
  return (
    <li className={`services__item ${className}`}>
      <img src={imgSrc} alt="" />
      <span>{children}</span>
    </li>
  );
}
