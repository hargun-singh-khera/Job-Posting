import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import toast, { Toaster } from 'react-hot-toast';
import { useParams } from 'react-router-dom';

const JobDetails = () => {
    const { id } = useParams()
    const [jobDetails, setJobDetails] = useState({})
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchJobDetails = async () => {
        try {
            setLoading(true)
            const response = await fetch(`https://job-posting-backend-alpha.vercel.app/job/${id}`)
            // console.log("response", response)
            const data = await response.json()
            // console.log("data", data)
            setJobDetails(data?.job)
        } catch (error) {
            setError(error?.message)
            console.error("Error while fetching jobs")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchJobDetails()
    }, [])


    return (
        <>
            <Navbar />
            <main className="container my-2">
                {loading && <div className="text-center text-primary py-5">
                    <div className="spinner-border" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <p>Loading...</p>
                </div>}
                {!loading && error && <p>Failed to fetch job details.</p>}
                {!loading && !error && !jobDetails && <p>Job details not found.</p>}
                {!loading && !error && jobDetails && <>
                    <h2 className="mb-3">{jobDetails?.title}</h2>
                    <div class="card">
                        <div class="card-body">
                            <p><strong>Company name:</strong> {jobDetails?.company}</p>
                            <p><strong>Location:</strong> {jobDetails?.location}</p>
                            <p><strong>Salary:</strong> {jobDetails?.salary}</p>
                            <p><strong>Job Type:</strong> {jobDetails?.type}</p>
                            <p><strong>Description:</strong> {jobDetails?.description}</p>
                            <p><strong>Qualifications:</strong>
                                <ol>
                                    {jobDetails?.qualifications?.split(". ")?.map((item, index) => <li key={index}>{item}</li>)}
                                </ol>
                            </p>
                        </div>
                    </div>
                </>}
            </main>
            <Toaster />
        </>
    )
}

export default JobDetails