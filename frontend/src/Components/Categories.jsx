import React from "react";
import { 
  FaBook, 
  FaFlask, 
  FaLaptopCode, 
  FaLeaf, 
  FaUserGraduate, 
  FaGlobe 
} from "react-icons/fa";

const categories = [
  {
    title: "Education & Research",
    items: ["Study Materials", "Project Guidance", "Lab Manuals", "Exam Preparation"],
    icon: <FaBook />,
  },
  {
    title: "Science & Environment",
    items: ["Environmental Studies", "Climate & Ecology", "Biodiversity", "Sustainability"],
    icon: <FaFlask />,
  },
  {
    title: "Technology",
    items: ["AI & Digital Trends", "Cyber Safety", "Software & Apps", "Tech Reviews"],
    icon: <FaLaptopCode />,
  },
  {
    title: "Health & Lifestyle",
    items: ["Mental Health", "Nutrition", "Fitness", "Wellness Tips"],
    icon: <FaLeaf />,
  },
  {
    title: "Career & Skills",
    items: ["Career Guidance", "Internships", "Skill Development", "Entrepreneurship"],
    icon: <FaUserGraduate />,
  },
  {
    title: "Society & Culture",
    items: ["Social Issues", "Youth Voice", "Heritage", "Community"],
    icon: <FaGlobe />,
  },
];

const Categories = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 pt-25">
      <div className="mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="mt-2 text-gray-600">
            Explore topics across education, science, technology, health, careers, and culture.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold text-gray-900">
                <span className="text-indigo-600 text-2xl">
                  {cat.icon}
                </span>
                {cat.title}
              </h2>

              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-gray-700"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <button className="mt-5 w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700">
                Explore {cat.title}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;