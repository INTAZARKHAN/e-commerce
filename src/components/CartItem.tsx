export default function CartItem({ item }: any) {
  return (
    <div className="flex gap-4 border-b py-4">
      <img src={item.image} className="w-16 h-16 object-cover" />

      <div className="flex-1">
        <h2 className="font-medium">{item.name}</h2>
        <p className="text-sm text-gray-500">${item.price}</p>
      </div>

      <div>x{item.quantity}</div>
    </div>
  );
}