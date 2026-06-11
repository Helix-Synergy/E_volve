import React from "react";
import { FaDownload, FaFilePowerpoint, FaFolderOpen, FaPuzzlePiece, FaLink } from "react-icons/fa";
const resources = [
  { 
    title: "Free Downloads", 
    icon: FaDownload, 
    desc: "Download PDFs, guides, and study materials." 
  },
  { 
    title: "PPTs & Notes", 
    icon: FaFilePowerpoint, 
    desc: "Presentation slides and concise notes." 
  },
  { 
    title: "Question Banks", 
    icon: FaFolderOpen, 
    desc: "Practice questions for exams and interviews." 
  },
  { 
    title: "Templates", 
    icon: FaPuzzlePiece, 
    desc: "Ready-to-use templates for projects & resumes." 
  },
  { 
    title: "Useful Links", 
    icon: FaLink, 
    desc: "Curated links to helpful tools and websites." 
  },
];

const Resources = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-4 py-12 pt-25">
      <div className="mx-auto max-w-5xl">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
             Resources
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Free learning materials to help you grow faster.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((res) => (
            <button
              key={res.title}
              className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-left shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {/* Glow */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-indigo-500/10 to-blue-500/10 opacity-0 transition group-hover:opacity-100" />

              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
             <res.icon />
              </div>

              <h3 className="text-xl font-semibold text-gray-900">
                {res.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                {res.desc}
              </p>

              <span className="mt-4 inline-flex items-center text-sm font-medium text-indigo-600">
                Explore →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Resources;