
import JobList from "./JobList";

const Main = ({jobs, addFilter}) => {

    // console.log(jobs) just to test the json of our job if it's works well

    return (
        <main>
            {
                jobs.map((job, index) => {
                    return (
                    <JobList
                    key={index} 
                    job={job}
                    addToFilters={addFilter}
                    />
                    )
                })
            }
        </main>
    )
}

export default Main;