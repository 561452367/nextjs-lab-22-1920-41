interface UserCardProps {
  name: string;
  role: string;
  avatarUrl?: string;
}

export default function UserCard({ name, role, avatarUrl }: UserCardProps) {
  const fallbackAvatar = "https://ui-avatars.com/api/?name=" + encodeURIComponent(name) + "&background=random";

  return (
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition max-w-xs mx-auto">
      <img
        src={avatarUrl || fallbackAvatar}
        alt={name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-gray-100"
      />
      <h3 className="text-xl font-semibold text-black text-center">{name}</h3>
      <p className="text-center text-black mt-1">{role}</p>
    </div>
  );
}