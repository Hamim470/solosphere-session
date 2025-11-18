import React, { useEffect, useState } from "react";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import JobCard from "./JobCard";
import axios from 'axios';


const TabsCarousel = () => {

  const [jobs,setJobs]=useState([]);
  useEffect(()=>{
    const getData=async()=>{
      const {data}=await axios(`${import.meta.env.VITE_API_URL}/jobs`);
      console.log(data);
      setJobs(data);
    }
    getData();
  },[])

  return (
    <div className="max-w-7xl mx-auto p-6">
      <Tabs>
        <TabList>
          <Tab>Web Development</Tab>
          <Tab>Graphics Design</Tab>
          <Tab>Digital Marketing</Tab>
        </TabList>

        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {
              jobs.filter(j=>j.category==="Web Development").map(job => <JobCard key={job._id} job={job}></JobCard>)
            }
          </div>
        </TabPanel>
        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {
              jobs.filter(j=>j.category==="Graphics Design").map(job => <JobCard key={job._id} job={job}></JobCard>)
            }
          </div>
        </TabPanel>
        <TabPanel>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {
              jobs.filter(j=>j.category==="Digital Marketing").map(job => <JobCard key={job._id} job={job}></JobCard>)
            }
          </div>
        </TabPanel>

      </Tabs>
    </div>
  );
};

export default TabsCarousel;
