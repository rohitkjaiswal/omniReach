import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';
import { useAuthState } from 'react-firebase-hooks/auth';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [currentUser] = useAuthState(auth);

  useEffect(() => {
    async function fetchUser() {
      if (!currentUser) return;
      const userRef = doc(db, 'users', currentUser.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        setUser(userSnap.data());
      } else {
        console.log('No such user!');
      }
    }
    fetchUser();
  }, [currentUser]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className='container text-center py-4'>
      <h1 className='text-primary'>{user.name || 'No Name Provided'}</h1>
      <p>Email: {user.email || 'No Email Provided'}</p>
      <p>Plan: {user.plan || 'No Plan Selected'}</p>
      <p>Total Messages Sent: {user.totalMessages || 0}</p>

    </div>
  );
};

export default Profile;