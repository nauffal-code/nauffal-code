import Link from "next/link";

const MaintenancePage = () => {
  return (
    <div className="fixed top-0 left-0 flex flex-col items-center justify-center gap-6 w-full h-full z-11 text-center text-white bg-gray py-5 px-8">
      <span className="text-2xl font-bold text-red-500">
        The webpage is currently under maintenance.
      </span>
      <Link
        href="/"
        className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600"
      >
        Go back to the homepage
      </Link>
    </div>
  );
};

export default MaintenancePage;
