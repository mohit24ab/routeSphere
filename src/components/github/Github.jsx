import React from 'react';
import { useLoaderData } from 'react-router-dom';
import './Github.css'; // Import the CSS file

function Github() {
    const data = useLoaderData();
    
    return (
        <div className="github-container">
            <h1 className="github-title">GitHub Profile</h1>
            <div className="followers-count">
                Github followers: {data.followers}
            </div>
            <img 
                src={data.avatar_url} 
                alt="GitHub profile" 
                className="profile-image" 
                width={300} 
            />
        </div>
    );
}

export default Github;

export const githubInfoLoader = async () => {
    const response = await fetch('https://api.github.com/users/mohit24ab');
    const data = await response.json();
    return data;
}