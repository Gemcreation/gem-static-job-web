
import './App.scss';
import { useState } from 'react';
import Header from './component/Header';
import Main from "./component/Main";
import jobsData from "./assets/data.json";

function App() {
  
  const [jobs, setJobs] = useState(jobsData);
  const [filters, setFilters] = useState([]);

  // {type: "role", value: "senior"}

  const addFilter = (data) => {
    const dataExisting = filters.some(filter => filter.type === data.type && filter.value === data.value);
    if (!dataExisting) {

      const updatedFilters = [...filters, data];
      setFilters(updatedFilters);
      
      // const filteredJobs = jobs.filter(job => {
      //   return updatedFilters.indexOf(job.role) > -1
      // })

      // setJobs(filteredJobs);
    }
  }

  const clearFilters = () => {
    setFilters([]);
  }

  return (
    <>
      
      <Header filters={filters} clearFilters={clearFilters} />

      <Main jobs={jobs} addFilter={addFilter} />
    </>
  );
}

export default App;
