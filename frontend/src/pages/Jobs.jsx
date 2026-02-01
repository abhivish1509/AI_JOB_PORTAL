import JobCard from "../components/JobCard";

function Jobs() {
  const dummyJobs = [
    { _id: 1, title: "Frontend Developer", company: "StartupX", location: "Remote" },
    { _id: 2, title: "MERN Developer", company: "TechCorp", location: "Bangalore" },
  ];

  return (
    <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      {dummyJobs.map(job => (
        <JobCard key={job._id} job={job} />
      ))}
    </div>
  );
}

export default Jobs;
