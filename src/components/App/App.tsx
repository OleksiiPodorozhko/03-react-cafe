import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { toast, Toaster } from 'react-hot-toast';

export default function App() {
  // toast('Hello World');

  return (
    <>
      <div>
        <Toaster />
      </div>
    </>
  );
}
