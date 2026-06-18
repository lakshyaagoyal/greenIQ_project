import React, { useEffect, useState } from "react";
import { useMentorsQuery, useMyRequestedMeetings } from "../../api/meetings";
import MentorCard from "../mentor/MentorCard";
import BookedMeeting from "./BookedMeeting";
import SkeletonLoader from "../SkeletonLoader";
import Error from "../Error";

function Meeting() {
  const data = useMentorsQuery();
  const myrequestedmeetings = useMyRequestedMeetings();
    const {  isLoading:Meetingloading, isError:Meetingerror } = useMyRequestedMeetings();
    const {  isLoading:Mentorloading, isError:Mentorerror } = useMentorsQuery();
  const [meetings, setMeetings] = useState([]);
  const [bookedmeetings, setbookmeetings] = useState([]);
  useEffect(() => {
    setMeetings(data?.data);
    setbookmeetings(myrequestedmeetings.data);
  }, [myrequestedmeetings]);
  if(Meetingerror || Mentorerror){
    return <div><Error/></div>
  }
  
  if(Mentorloading || Meetingloading) {
    return (
      <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
        <h1 className="text-3xl font-merri dark:text-dark-text">Doubt Sessions (Book a 1:1 call)</h1>
        <div className="mt-8">
          <SkeletonLoader type="card" count={3} />
        </div>
      </div>
    );
  }
  
  return (
    <div className="base-container py-[5vh] dark:text-dark-text transition-colors duration-200">
      {/* <div className="w-1/4 h-screen ">
        <Leftbar />
      </div> */}



          <h1 className="text-3xl font-merri dark:text-dark-text">
            Doubt Sessions{"("}Book a 1:1 call{")"}
          </h1>
          

        <div className="primary-container ">
            <div className="text-center font-serif text-4xl">Available <span className="font-comf text-theme">Mentors</span></div>
            <hr className="my-5" />
            <div className="flex-row-center">
              {meetings?.length > 0 ? (
                meetings?.map((meet) => (
                  <MentorCard
                    key={meet.id}
                    id={meet.id}
                    phonenumber={meet.phonenumber}
                    email={meet.email}
                    name={meet.name}
                  />
                ))
              ) : (
                <h1>no mentors found</h1>
              )}
            </div>
            <div className="text-center font-serif text-4xl mt-10 mb-5">Booked <span className="font-comf text-theme">Calls</span></div>
        <hr className="my-5" />
        <div className="flex-row-center">
            {bookedmeetings?.length > 0 ? (
                bookedmeetings?.map((meeting) => (
                  <BookedMeeting
                    key={meeting.id}
                    dates={meeting.dates}
                    status={meeting.status}
                    name={meeting.guest.name}
                    notes={meeting.notes}
                  />
                ))
              ) : (
                <h1>No booked meetings found</h1>
            )}
        </div>
        </div>
       
        
       
         
        
      </div>
  );
}

export default Meeting;
