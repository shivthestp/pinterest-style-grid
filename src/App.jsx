import React, { useState } from 'react';
import ImageGrid from './components/ImageGrid';
import ImageUploader from './components/ImageUploader';

// Dummy data for initial load
const initialImages = [
    { id: 1, url: 'https://picsum.photos/400/600' },
    { id: 2, url: 'https://picsum.photos/400/300' },
    { id: 3, url: 'https://picsum.photos/400/500' },
    { id: 4, url: 'https://picsum.photos/400/450' },
    { id: 5, url: 'https://picsum.photos/400/700' },
    { id: 6, url: 'https://picsum.photos/400/400' },
];

export default function App() {
    const [images, setImages] = useState(initialImages);
    const [hasMore, setHasMore] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false); // State for the modal

    const handleNewUploads = (newFiles) => {
        // Add new files to the top of the list
        setImages((prevImages) => [...newFiles, ...prevImages]);
        setIsModalOpen(false); // Close modal after upload
    };

    const fetchMoreData = () => {
        if (images.length >= 30) {
            setHasMore(false);
            return;
        }
        
        // Simulate fetching two new images after a delay
        setTimeout(() => {
            const newMoreImages = [
                { id: Date.now(), url: `https://picsum.photos/400/${600 + Math.floor(Math.random() * 200)}` },
                { id: Date.now() + 1, url: `https://picsum.photos/400/${300 + Math.floor(Math.random() * 200)}` },
            ];
            setImages((prevImages) => [...prevImages, ...newMoreImages]);
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header with Upload Button */}
            <header className="sticky top-0 bg-white shadow-md p-4 flex justify-between items-center z-10">
                <h1 className="text-2xl font-semibold text-gray-900">Pinterest Grid</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-primary text-white py-2 px-4 rounded-full font-medium hover:bg-brand-primary/90 transition"
                >
                    Upload Pin
                </button>
            </header>

            {/* Masonry Grid and Infinite Scroll */}
            <ImageGrid images={images} fetchMoreData={fetchMoreData} hasMore={hasMore} />

            {/* Modal Wrapper for Uploader */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-lg mx-4">
                        <ImageUploader 
                            onImageUpload={handleNewUploads} 
                            onClose={() => setIsModalOpen(false)} 
                        />
                    </div>
                </div>
            )}
        </div>
    );
}