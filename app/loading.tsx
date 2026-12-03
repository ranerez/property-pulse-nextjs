'use client';
import ClipLoader from 'react-spinners/ClipLoader';

const LoadingPage = () => {
  const override = {
    display: 'block',
    margin: '100px auto',
  };
  return (
    <div className='flex justify-center items-center h-screen'>
      <ClipLoader size={50} color={'#3498db'} cssOverride={override} />
    </div>
  );
};

export default LoadingPage;
