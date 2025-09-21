
import './App.scss';
import { useState } from 'react';
import Header from './component/Header';
import Main from "./component/Main";
import jobsData from "./assets/data.json";

function App() {
  
  const [jobs, setJobs] = useState(jobsData);
  const [filters, setFilters] = useState([]);

  const addFilter = (data) => {
    if (filters.indexOf(data) < 0) {
      setFilters([...filters, data]);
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
