import React, { useEffect, useState } from "react";
import Leftbar from "../Leftbar";
import { getTestsQuery } from "../../api/test";
import Error from "../Error";
import Loading from "../Loading";
import Searchbox from "../SearchBox";
import { AiFillEye } from "react-icons/ai";
import TestViewer from "./TestViewer";

const Test = () => {
  const queries = getTestsQuery();
  const { data, isLoading, isError } = queries;
  const [test, setTest] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTest, setActiveTest] = useState(null); // { id, title }

  useEffect(() => {
    setTest(data);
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
    return (
      <div>
        <Error />
      </div>
    );
  }
  return (
    <div>
      {isLoading ? (
        <div>
          <Loading />
        </div>
      ) : (
        <div className="base-container py-[5vh]">
          <h1 className="font-merri text-3xl">Tests Available for You</h1>

          <Searchbox
            test="Search your test.."
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
          <hr className="my-5" />
          <div className="overflow-auto rounded-lg bg-green-100 text-center text-sm p-5">
            <table className="font-comf w-full">
              <thead>
                <tr className="font-mono">
                  <th>Subject</th>
                  <th>Description</th>
                  <th>Date</th>
                  <th>Created By</th>
                  <th>Options</th>
                </tr>
              </thead>
              <tbody>
                {filteredTests?.map((item) => (
                  <tr key={item.id}>
                    <td>{item.subject.name}</td>
                    <td>{item.description}</td>
                    <td>
                      {new Date(item?.createdAt).toLocaleDateString(
                        "en-US",
                        options
                      )}
                    </td>
                    <td>{item.owner.name}</td>
                    <td className="flex-row-center mx-auto text-lg">
                      <button
                        onClick={() =>
                          setActiveTest({ id: item.id, title: item.title })
                        }
                        className="p-2 rounded-full hover:bg-green-200 transition"
                        aria-label={`View test: ${item.title}`}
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
      )}

      {activeTest && (
        <TestViewer
          testId={activeTest.id}
          testTitle={activeTest.title}
          onClose={() => setActiveTest(null)}
        />
      )}
    </div>
  );
};

export default Test;
