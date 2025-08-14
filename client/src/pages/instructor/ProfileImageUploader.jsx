import React, { useRef, useState, useEffect } from 'react';
import axios from 'axios';

const ProfileImageUploader = ({ initialImage, token, onImageChange }) => {
  const [profileImage, setProfileImage] = useState(initialImage);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef();

  useEffect(() => {
    setProfileImage(initialImage);
  }, [initialImage]);

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('profile_photo', file);
      const res = await axios.patch(
        `${import.meta.env.VITE_API_URL}/api/v1/accounts/profile-photo/`,
        formData,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      setProfileImage(res.data.profile_photo_url);
      if (onImageChange) onImageChange(res.data.profile_photo_url);
      window.dispatchEvent(new Event('profileImageUpdated'));
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="relative inline-block text-center">
      <img
        src={profileImage}
        alt="Profile"
        className="w-10 h-10 rounded-full object-cover border broder-teal-600 hover:border-teal-800 transition-colors cursor-pointer"
        onClick={handleAvatarClick}
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
      />
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
        disabled={uploading}
      />
      {error && <div className="text-red-500 text-xs mt-1">{error}</div>}
    </div>
  );
};

export default ProfileImageUploader; 