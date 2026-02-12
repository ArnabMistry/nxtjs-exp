import React from 'react';
// import DarkVeil from './darkveil';
// import { Header } from '../components/header-2';
import Button from './mbutton';
const Hero = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">

      {/* Background Component — FIXED */}
      {/* <div className="absolute inset-0 z-0 pointer-events-none">
        <DarkVeil />
      </div> */}
      {/* <div className="relative z-10">
        <Header />
      </div> */}
      {/* Hero Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="max-w-6xl text-center">

          {/* Main Headline */}
          <h1 className="mb-8 text-5xl font-light leading-none tracking-wide text-white sm:text-6xl md:text-7xl lg:text-8xl">
            We only{' '}
            <span className="font-light text-teal-400">build</span>
            <br />
            what we are really
            <br />
            really{' '}
            <span className="font-light italic text-amber-200">good</span> at.
          </h1>

          {/* Subheading */}
          <p className="mb-12 align-text-bottom leading-tight text-left 
           text-[12px] sm:text-[14px] md:text-[16px]
           font-light text-white">
            Get ready to{' '}
            <span className="text-teal-400 underline decoration-pink-500">accelerate your career</span>
            <br />
            with customized courses and <br/>leave your mark in the tech industry
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <Button />
          </div>

        </div>
      </div>

    </div>
  );
};

export default Hero;
