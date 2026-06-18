import React from "react";

const Newsfeed = () => {
  return (
    <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
      <h2 className="text-3xl font-merri mb-6 dark:text-dark-text">Latest News & Updates</h2>
      <p className="text-gray-500 dark:text-dark-muted mb-6">Stay informed with the latest educational news, scholarships, and opportunities.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-dark-card shadow-lg dark:shadow-gray-900/20 rounded-lg overflow-hidden transition-colors">
          <img
            src="https://www.lbcc.edu/sites/main/files/imagecache/lightbox/main-images/scholarships.jpg"
            alt="Scholarship"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-2">Scholarship Opportunities</h3>
            <p className="text-gray-600 dark:text-dark-muted text-sm mb-4">Find the latest scholarship opportunities for rural students.</p>
            <button className="text-theme font-semibold hover:underline dark:text-green-400">Read More →</button>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card shadow-lg dark:shadow-gray-900/20 rounded-lg overflow-hidden transition-colors">
          <img
            src="https://images.theconversation.com/files/191827/original/file-20171025-25516-g7rtyl.jpg"
            alt="Education"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-2">New Courses Added</h3>
            <p className="text-gray-600 dark:text-dark-muted text-sm mb-4">Explore our newly added courses designed for rural education.</p>
            <button className="text-theme font-semibold hover:underline dark:text-green-400">Read More →</button>
          </div>
        </div>
        <div className="bg-white dark:bg-dark-card shadow-lg dark:shadow-gray-900/20 rounded-lg overflow-hidden transition-colors">
          <img
            src="https://newlookschool.com/wp-content/uploads/2021/08/Knolage-and-Learning.jpg"
            alt="Learning"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800 dark:text-dark-text mb-2">Upcoming Events</h3>
            <p className="text-gray-600 dark:text-dark-muted text-sm mb-4">Stay tuned for upcoming webinars and interactive sessions.</p>
            <button className="text-theme font-semibold hover:underline dark:text-green-400">Read More →</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsfeed;
