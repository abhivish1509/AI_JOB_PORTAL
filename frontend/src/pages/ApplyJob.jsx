import { useParams } from "react-router-dom";
import axios from "axios";
import { useState } from "react";

function ApplyJob() {
  const { jobId } = useParams();
  const [resume, setResume] = useState(null);

  const handleApply = async () => {
    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobId", jobId);

    await axios.post(
      "http://localhost:5000/api/apply",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );

    alert("Applied Successfully");
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Upload Resume</h2>

      <input
        type="file"
        onChange={(e) => setResume(e.target.files[0])}
      />

      <button
        onClick={handleApply}
        className="block mt-4 bg-green-600 text-white px-4 py-2"
      >
        Apply
      </button>
    </div>
  );
}

export default ApplyJob;
