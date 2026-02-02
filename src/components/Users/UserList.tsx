import { useEffect } from "react";
import { fetchUsers } from "../../features/users/usersSlice";
import { useAppDispatch, useAppSelector } from "../../store/hook";

export const UserList = () => {
  const dispatch = useAppDispatch();
  const { users, loading, error } = useAppSelector((state) => state.users);

  const cardStyle =
    "p-4 mb-3 rounded-xl bg-[#1a1a1a] border border-transparent hover:border-[#646cff] transition-all cursor-default shadow-lg text-left";
  const statusStyle = "text-center py-10 text-lg font-medium text-[#646cff]";
  const emailStyle = "text-sm text-[#888] mt-1";
  const nameStyle = "text-lg font-bold text-white";

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) {
    return <div className={statusStyle}>Loading...</div>;
  }

  if (error) {
    return <div className={`${statusStyle} text-red-500`}>Error: {error}</div>;
  }

  return (
    <div className="max-w-2xl mx-auto p-8 bg-[#242424] min-h-screen text-white/90">
      <h2 className="text-4xl font-black mb-8 text-center tracking-tight">
        User <span className="text-[#646cff]">List</span>
      </h2>

      <div className="flex flex-col">
        {users.map((user) => (
          <div key={user.id} className={cardStyle}>
            <div className={nameStyle}>{user.name}</div>
            <div className={emailStyle}>{user.email}</div>
          </div>
        ))}
      </div>

      {users.length === 0 && (
        <div className="text-gray-500 text-center mt-10">No users found</div>
      )}
    </div>
  );
};
