import { Link } from "react-router-dom";
import Layout from "../components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-4 py-20 text-center md:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-nova-red">404</p>
        <h1 className="mt-5 text-5xl font-black tracking-tight md:text-7xl">Page not found</h1>
        <p className="mt-5 max-w-xl text-white/58">
          The page you are looking for does not exist in this demo project.
        </p>
        <Link
          to="/"
          className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-bold text-black"
        >
          Back to home
        </Link>
      </section>
    </Layout>
  );
}
