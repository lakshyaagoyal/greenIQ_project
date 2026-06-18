import React from "react";
import ScholarshipCard from "./ScholarshipCard";
import Leftbar from "./Leftbar";

const Newsfeed = () => {
  return (
    <div className=" base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
      <div>
        <h2 className="text-3xl font-merri mb-5 m-3 dark:text-dark-text">News</h2>
      </div>
      <div className="flex flex-col items-center gap-4">
        <ScholarshipCard title="National Merit Scholarship" description="A prestigious scholarship for outstanding students from rural backgrounds. Covers full tuition and provides a monthly stipend for living expenses." />
        <ScholarshipCard title="STEM Excellence Award" description="Designed for students excelling in Science, Technology, Engineering, and Mathematics. Includes mentorship opportunities with industry professionals." />
        <ScholarshipCard title="Girl Child Education Fund" description="Supporting girls' education in rural areas with financial assistance, school supplies, and mentorship programs." />
        <ScholarshipCard title="Sports Talent Scholarship" description="For students with exceptional sports achievements. Covers coaching fees, equipment, and tournament participation costs." />
        <ScholarshipCard title="Community Leadership Grant" description="Recognizes students who demonstrate leadership in community service and social impact initiatives in their local areas." />
      </div>
    </div>
  );
};

export default Newsfeed;
