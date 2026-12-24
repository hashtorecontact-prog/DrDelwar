import { Link } from "react-router-dom";
import { Home, ArrowLeft, Stethoscope } from "lucide-react";
import Meta from "../components/Meta";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <Meta
        title="Page Not Found (404) | Prof. Dr. M. H. M. Delwar Hossain"
        description="The requested page could not be located. Browse clinical specialties, chamber hours, or contact Dr. Delwar."
      />

      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#075B96]/15 shadow-sm text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#EAF5F8] text-[#075B96] flex items-center justify-center mx-auto">
          <Stethoscope className="w-8 h-8" />
        </div>

        <div className="space-y-1">
          <span className="text-4xl font-extrabold text-[#075B96] tabular-nums">404</span>
          <h1 className="text-xl font-bold text-[#123B5D]">Page Not Found</h1>
          <p className="text-xs text-[#718096] leading-relaxed">
            The page you are looking for may have been moved or does not exist. Please return to the homepage or browse our clinical sections.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#075B96] hover:bg-[#064877] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#123B5D] bg-slate-100 hover:bg-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Contact Chamber</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
