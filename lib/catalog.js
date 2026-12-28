export const products = [
  { id: '9013', name: 'Everest Fluted Pot', category: 'Round pots', description: 'A tall, softly fluted planter with a wide opening.', colors: ['Ivory', 'Terracotta', 'Sage'], image: '/products/9013.png' },
  { id: '8000', name: 'Classic Rim Pot', category: 'Round pots', description: 'A familiar round planter with a generous rolled rim.', colors: ['Terracotta', 'Ivory', 'Forest'], image: '/products/8000.png' },
  { id: '4012', name: 'Smooth Studio Pot', category: 'Round pots', description: 'A smooth, gently tapered pot for simple displays.', colors: ['Ivory', 'Sage', 'Terracotta'], image: '/products/4012.png' },
  { id: 'pot', name: 'Petal Facet Pot', category: 'Decorative pots', description: 'A sculpted petal rim and faceted sides with a matching saucer.', colors: ['Ice blue', 'Ivory', 'Sage'], image: '/products/pot.png' },
  { id: '9005', name: 'Everest Square Pot', category: 'Square pots', description: 'A clean square planter with a flared upper edge.', colors: ['Ivory', 'Terracotta', 'Forest'], image: '/products/9005.png' }
];
export const colors = { Ivory: '#f1e8d7', Terracotta: '#b86140', Sage: '#91a681', Forest: '#426653', 'Ice blue': '#b5d7e7' };
export const business = { name: 'Global Kitchen Center', location: 'Kathmandu, Nepal' };
export function whatsapp(message) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').replace(/\D/g, '');
  return 'https://wa.me/' + number + '?text=' + encodeURIComponent(message);
}
