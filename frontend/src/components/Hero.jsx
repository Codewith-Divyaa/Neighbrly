import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="flex flex-col items-center gap-8 px-6 py-12 md:flex-row">
      <div className="flex-1">
        <h1 className="text-4xl font-bold">Fixed means you say so.</h1>
        <p className="mt-4 text-gray-600">
          Raise a complaint, track every step, and close it only when it is
          really fixed.
        </p>
        <Link
          to="/login"
          className="mt-6 inline-block bg-gray-700 px-6 py-3 text-white"
        >
          Register your society
        </Link>
      </div>
      <div className="flex h-64 w-full flex-1 items-center justify-center bg-gray-200">
        Image
      </div>
    </section>
  );
}
