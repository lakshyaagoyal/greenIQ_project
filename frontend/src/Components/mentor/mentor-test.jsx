import React, { useEffect, useState } from "react";
import { AiFillEye } from 'react-icons/ai';

import { useMentorTestsQuery } from "../../api/test";
import SkeletonLoader from "../SkeletonLoader";
import Error from "../Error";
import Searchbox from "../SearchBox";
import TestViewer from "../student/TestViewer";

function Mentortest() {
  const {  data, isLoading, isError } =  useMentorTestsQuery();

  const [test, setTest] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTest, setActiveTest] = useState(null); // { id, title }

  useEffect(() => {
    if (data) {
      setTest(data);
    }
  }, [data]);
  const filteredTests = test?.filter((item) =>
    item.subject.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const options = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };

  if (isError) {
    return <div><Error/></div>
  }

  return (
    <div>
      {
        isLoading ? (
          <div className="base-container py-[5vh]">
            <SkeletonLoader type="table" count={4} />
          </div>
        ) : (
          <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
            <h1 className="text-3xl font-merri dark:text-dark-text">Your Created Tests</h1>
            <Searchbox text="Search for the test..." searchQuery={searchQuery} setSearchQuery={setSearchQuery}/>
            <hr className="my-5"/>
            <div className="overflow-auto rounded-lg bg-green-100 dark:bg-green-900/30 text-center text-sm p-5 transition-colors duration-200">
              <table className="font-comf w-full">
                <thead>
                  <tr className="font-mono">
                    <th>Subject</th>
                    <th>Description</th>
                    <th>Date</th>
                    <th>Class</th>
                    <th>Options</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTests?.map((item) => (
                    <tr key={item.id}>
                      <td>{item?.subject?.name}</td>
                      <td>{item?.description}</td>
                      <td>{new Date(item?.createdAt).toLocaleDateString("en-US",options)}</td>
                      <td>{item.class.name}</td>
                      <td className="flex-row-center mx-auto text-lg">
                        <button
                          onClick={() =>
                            setActiveTest({ id: item.id, title: item.title })
                          }
                          className="p-2 rounded-full hover:bg-green-200 transition"
                          aria-label={`Preview test: ${item.title}`}
                        >
                          <AiFillEye />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      }

      {activeTest && (
        <TestViewer
          testId={activeTest.id}
          testTitle={activeTest.title}
          onClose={() => setActiveTest(null)}
        />
      )}
    </div>
  );
}

export default Mentortest;
