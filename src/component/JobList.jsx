
import photoSnapImg from "../assets/images/photosnap.svg";

const JobList = () => {

    return(

        <article className="flex">
            <div className="flex">
                <img src={photoSnapImg} alt="Photosnap" />
                <div className="job-details">
                    <div>
                        <span className="job-company">Photosnap</span>
                        <span className="job-new">New!</span>
                        <span className="job-featured">Featured</span>
                    </div>
                    <p>Senior Frontend Developer</p>
                    <div className="flex">
                        <span>1d ago</span>
                        <span>.</span>
                        <span>Full time</span>
                        <span>.</span>
                        <span>USA Only</span>
                    </div>
                </div>
            </div>

            <div>
                <button>Frontend</button>
                <button>Senior</button>
                <button>HTML</button>
                <button>CSS</button>
                <button>JavaScript</button>
            </div>
        </article>
    )
}

export default JobList;