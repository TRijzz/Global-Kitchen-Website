export default function PhotoPot({ product, className = '', priority = false }) {
  return <span className={'photo-pot '+className}>
    <span className="photo-shadow" aria-hidden="true"/>
    <img src={product.image} alt={product.name} loading={priority?'eager':'lazy'} draggable="false"/>
  </span>;
}
