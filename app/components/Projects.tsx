"use client";
import { useState, useEffect } from 'react';
import Repositories from './Repositories';

const Portfolio = () => {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/Undefined223/repos');
        const data = await response.json();
        console.log(data);
        setRepos(data);
      } catch (error) {
        console.error('Error fetching repositories:', error);
      }
    };

    fetchRepos();
  }, []);

  return (
    <div>
      <Repositories repositories={repos} />
    </div>
  );
};

export default Portfolio;