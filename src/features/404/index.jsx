import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col justify-center items-center">
      <h1 className="not-found relative text-8xl text-gray-900 font-semibold">
        404
      </h1>
      <p className="text-blue-600 font-semibold text-2xl">Page Not Found</p>
      <Link to={"/"}>
        <span className="font-semibold text-blue-900 underline decoration-solid">
          Go To Home
        </span>
      </Link>
    </div>
  );
};

export default NotFound;
