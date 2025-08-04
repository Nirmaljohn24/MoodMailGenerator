import React, { useState } from 'react';
import MoodInput from '@/components/MoodInput';
import MoodOutput from '@/components/MoodOutput';

const Home = () => {
  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("");
  const [footer, setFooter] = useState("");
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    const lowerMood = mood.toLowerCase();
     
    if(lowerMood.includes("happy")) {
      setSubject("Feeling Great! Today")
      setFooter("Stay positive and keep smiling! 😊");
  }else if(lowerMood.includes("sad")) {
      setSubject("A Bit Down Today")
      setFooter("It's okay to feel sad sometimes. Take care! 💔");
  } else if(lowerMood.includes("angry")) {
      setSubject("Need to Vent")
      setFooter("Take a deep breath and let it out! 😤");
  } else {
      setSubject("Mood Update")
      setFooter("Every day is a new opportunity! 🌟");
  }
    setGenerated(true);
  };

  const handleReset = () => {
    setMood("");
    setSubject("");
    setFooter("");
    setGenerated(false);
  }

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
      <h2 className='text-2xl font-bold text-gray-800'>MoodMail Generator</h2>
      <MoodInput 
        mood={mood} 
        setMood={setMood}
        onGenerate={handleGenerate}
        disabled={generated} // also fix spelling from `diabled` to `disabled`
      />
      <MoodOutput  subject={subject}
      footer={footer}
      onReset={handleReset}
      />
    </div>
  );
};

export default Home;
