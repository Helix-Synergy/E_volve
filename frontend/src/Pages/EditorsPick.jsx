import React from 'react'

const EditorsPick = () => {
  return (
    <div>
      <section className="w-full bg-white py-16 px-4 sm:px-6 md:px-10 lg:px-16">
  <div className="max-w-5xl mx-auto">
    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
      Editor’s Pick
    </h2>

    <p className="text-base sm:text-lg text-gray-700 mb-2">
      At e-Volve, we believe:
    </p>

    <p className="text-base sm:text-lg text-gray-700 mb-6">
      Information empowers. Knowledge transforms. Learning evolves.
    </p>

    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-4">
      Our Promise
    </h3>

    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700 text-base sm:text-lg list-disc list-inside">
      <li>Integrity</li>
      <li>Quality</li>
      <li>Innovation</li>
      <li>Accessibility</li>
      <li>Excellence</li>
    </ul>
  </div>
</section>
    </div>
  )
}

export default EditorsPick
