import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="bg-white p-5 shadow hover:shadow-lg transition">
      <h3 className="text-xl font-bold">{job.title}</h3>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-sm">{job.location}</p>

      <Link
        to={`/apply/${job._id}`}
        className="inline-block mt-4 bg-blue-500 text-white px-4 py-2"
      >
        Apply
      </Link>
    </div>
  );
}

export default JobCard;
