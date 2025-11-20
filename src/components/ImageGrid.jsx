import React from 'react';
import Masonry, { ResponsiveMasonry } from 'react-responsive-masonry';
import InfiniteScroll from 'react-infinite-scroll-component';

// Standard Tailwind Spinner Component
const Spinner = () => (
  <div className="flex justify-center items-center p-8">
    <div className="w-8 h-8 border-4 border-t-4 border-t-brand-primary border-gray-200 rounded-full animate-spin"></div>
  </div>
);

export default function ImageGrid({ images, fetchMoreData, hasMore }) {
  const columnsCountBreakPoints = { 350: 2, 750: 3, 1000: 4, 1200: 5 };

  return (
    <InfiniteScroll
      dataLength={images.length}
      next={fetchMoreData}
      hasMore={hasMore} 
      loader={<Spinner />} // Using the professional spinner here
      endMessage={<p className="text-center p-8 text-gray-500 font-medium">You have seen all the pins!</p>}
      style={{ overflow: 'visible' }} // Allows sticky header to work better
    >
      <div className="p-4 md:p-6 lg:p-8">
        <ResponsiveMasonry columnsCountBreakPoints={columnsCountBreakPoints}>
          <Masonry gutter="12px"> 
            {images.map((image) => (
              <div 
                key={image.id} 
                className="rounded-lg overflow-hidden shadow-sm group"
              >
                {/* Pin Styling */}
                <img
                  src={image.url || image.preview}
                  alt="Pinterest Pin"
                  className="w-full h-auto object-cover block transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer"
                />
              </div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </InfiniteScroll>
  );
}