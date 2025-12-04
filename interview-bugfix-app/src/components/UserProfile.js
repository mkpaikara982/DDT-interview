import React, { useState, useEffect } from 'react';
import { fetchUserData } from '../utils/userUtils';

const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserData = async () => {
      try {
        console.log('Fetching user data');
        const userData = await fetchUserData(userId);
        // console.log(userData);
        
        // Check if userData is empty or invalid
        if (!userData || Object.keys(userData).length === 0) {
          throw new Error('No valid user data received');
        }
        
        setUser(userData);
        setLoading(false);
      } catch (error) {
        console.error('Error loading user data:', error);
        setUser(null);
        setLoading(false);
      }
    };

    loadUserData();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return (<div>User not found</div>);

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Posts: {user.posts?.length || 0}</p>
    </div>
  );
};

export default UserProfile;