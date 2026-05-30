import { getCoursesQuery } from "../../api/course";
import Error from "../Error";
import Loading from "../Loading";
import Searchbox from "../SearchBox";
import React, { useState, useEffect } from "react";
import { GetUserQuery } from "../../api/user";

function Courses() {
  const userData = GetUserQuery();
  const user = userData?.data;
  const classname = user?.classname || "11";
  
  const { data, isLoading, isError } = getCoursesQuery(classname);
  const [searchQuery, setSearchQuery] = useState("");

  if (isError) {
    return <div><Error/></div>;
  }

  if (!isLoading && data && data.length === 0) {
    return (
      <div className="base-container py-[5vh]">
        <div className="p-4 overflow-y-auto">Courses not found for your class.</div>
      </div>
    );
  }

  return (
    <div>
      {isLoading ? (
        <div><Loading/></div>
      ) : (
        <div className="base-container py-[5vh]">
            <h2 className="text-3xl font-merri mb-5">Courses for Class {classname}</h2>
            <Searchbox text="Search for the course.." searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
            <hr className="my-5"/>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data?.map((course) => (
                <div
                  key={course.id}
                  className="bg-green-200 w-[270px] h-[250px] rounded-lg bg-contain group cursor-pointer shadow-lg"
                  style={{ backgroundImage: `url(${course.img})` }}
                >
                  <div className="group-hover:opacity-80 opacity-0 bg-theme text-center flex-col-center w-full h-full rounded-lg p-5 font-comf">
                    <h1 className="text-primary text-3xl font-merri">{course.name}</h1>
                    <p className="text-white">{course.description}</p>
                  </div>
                </div>
              ))}
            </div>
        </div>
      )}
    </div>
  );
}

export default Courses;
