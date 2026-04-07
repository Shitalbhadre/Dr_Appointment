const BulletList = ({ items = [] }) => {
  return (
    <ul className="space-y-2 pl-6">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-2">
          <span className="text-orange-500 mt-1">•</span>
          <span className="text-gray-700">{item}</span>
        </li>
      ))}
    </ul>
  );
};

export default BulletList;