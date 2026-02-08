import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import { Link } from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';

const Home = () => {

    const [jobs, setJobs] = useState([])
    const [query, setQuery] = useState("")

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchJobs = async () => {
        try {
            setLoading(true)
            const response = await fetch("https://job-posting-backend-alpha.vercel.app/jobs")
            // console.log("response", response)
            const data = await response.json()
            // console.log("data", data)
            setJobs(data?.jobs)
        } catch (error) {
            setError(error.message)
            console.error("Error while fetching jobs")
        } finally {
            setLoading(false)
        }
    }

    const deleteJob = async (jobId) => {
        try {
            const response = await fetch(`https://job-posting-backend-alpha.vercel.app/job/${jobId}`, {
                method: "DELETE"
            })
            // console.log("response", response)
            const data = await response.json()
            // console.log("data", data)
            toast.success("Job deleted successfully")
            setJobs(prev => prev.filter(job => job._id !== jobId))
        } catch (error) {
            toast.error("Failed to delete job")
            console.error("Error while deleting job")
        }
    }

    useEffect(() => {
        fetchJobs()
    }, [])

    const filteredJobs = query !== "" ? jobs?.filter(job => job.title.toLowerCase().includes(query.toLowerCase())) : jobs

    return (
        <>
            <Navbar />
            <main className="container my-2">
                <input className="form-control me-2 mt-1 mb-2" value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder="Search by job title..." aria-label="Search" />
                <h2 className="mb-3">All Jobs</h2>
                {loading && <div className="text-center text-primary py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading jobs...</p>
                </div>}
                {!loading && error && <p>Failed to fetch jobs</p>}
                <div className="row">
                    {!loading && !error && filteredJobs?.length === 0 && <p>No jobs found.</p>}
                    {!loading && !error && filteredJobs?.length > 0 && filteredJobs?.map(job => <div key={job._id} className="col-md-4 mb-2">
                        <div class="card">
                            <div class="card-body p-4">
                                <h4>{job?.title}</h4>
                                <p><strong>Company name:</strong> {job?.company}</p>
                                <p><strong>Location:</strong> {job?.location}</p>
                                <p><strong>Job Type:</strong> {job?.type}</p>
                                <div className="mt-1 d-md-flex justify-content-between gap-2">
                                    <Link to={`/job/${job._id}`} className="btn btn-primary w-100 mb-2 mb-md-0">See Details</Link>
                                    <button onClick={() => deleteJob(job._id)} className="btn btn-danger w-100">Delete</button>
                                </div>
                            </div>
                        </div>
                    </div>)}
                </div>
            </main>
            <Toaster />
        </>
    )
}

export default Home