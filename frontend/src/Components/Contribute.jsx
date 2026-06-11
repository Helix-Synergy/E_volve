import React from "react";
import { 
  FaPenNib, 
  FaFileAlt, 
  FaStar, 
  FaUpload, 
  FaLock 
} from "react-icons/fa";

const options = [
  { title: "Write for Us", icon: <FaPenNib /> },
  { title: "Submission Guidelines", icon: <FaFileAlt /> },
  { title: "Author Benefits", icon: <FaStar /> },
  { title: "Upload Article", icon: <FaUpload /> },
  { title: "Contributor Login", icon: <FaLock /> },
];

const Contribute = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 pt-25">
      <div className="mx-auto max-w-3xl">
        
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="flex items-center justify-center gap-2 text-3xl font-bold text-gray-900">
            <FaPenNib className="text-indigo-600" />
            Contribute
          </h1>
          <p className="mt-2 text-gray-600">
            Share your knowledge and get featured on e-Volve.
          </p>
        </div>

        {/* Options */}
        <div className="space-y-4">
          {options.map((opt) => (
            <div
              key={opt.title}
              className="flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md hover:-translate-y-1"
            >
              <span className="text-indigo-600 text-lg">
                {opt.icon}
              </span>
              <span className="text-gray-800 font-medium">
                {opt.title}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Contribute;