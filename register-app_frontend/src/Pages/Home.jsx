export default function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user)
    return <h2 className="text-center mt-20">Please login first</h2>;

  const title = user.gender === "male" ? "Mr" : "Mrs";

  return (
    <div className="text-center mt-20 text-2xl font-bold">
      Welcome to my Full Stack Project {title} {user.name} 🎉
    </div>
  );
}