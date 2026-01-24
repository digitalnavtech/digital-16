import { auth } from "@/auth";

const Home = async () => {
  const session = await auth();
  console.log(session);
  return (
    <div className="card">
      <h1 className="h1-bold font-inter">Welcome to Next js 16</h1>
    </div>
  );
};

export default Home;
