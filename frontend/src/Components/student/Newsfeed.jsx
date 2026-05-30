import React from "react";

const Newsfeed = () => {
  return (
    <div className="base-container py-[5vh]">
      <h2 className="text-3xl font-merri mb-6">Latest News & Updates</h2>
      <p className="text-gray-500 mb-6">Stay informed with the latest educational news, scholarships, and opportunities.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://www.lbcc.edu/sites/main/files/imagecache/lightbox/main-images/scholarships.jpg"
            alt="Scholarship"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Scholarship Opportunities</h3>
            <p className="text-gray-600 text-sm mb-4">Find the latest scholarship opportunities for rural students.</p>
            <button className="text-theme font-semibold hover:underline">Read More →</button>
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://images.theconversation.com/files/191827/original/file-20171025-25516-g7rtyl.jpg"
            alt="Education"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 mb-2">New Courses Added</h3>
            <p className="text-gray-600 text-sm mb-4">Explore our newly added courses designed for rural education.</p>
            <button className="text-theme font-semibold hover:underline">Read More →</button>
          </div>
        </div>
        <div className="bg-white shadow-lg rounded-lg overflow-hidden">
          <img
            src="https://newlookschool.com/wp-content/uploads/2021/08/Knolage-and-Learning.jpg"
            alt="Learning"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Upcoming Events</h3>
            <p className="text-gray-600 text-sm mb-4">Stay tuned for upcoming webinars and interactive sessions.</p>
            <button className="text-theme font-semibold hover:underline">Read More →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsfeed;
