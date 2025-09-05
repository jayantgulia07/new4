import { useState } from "react";
import translationImg from "../assets/Translation.jpg";
import comparerImg from "../assets/comparer.png";
import writerImg from "../assets/writer.png";
import intelligenceImg from "../assets/intelligence.png";
import downloadImg from "../assets/download.jpg"
import download2Img from "../assets/download2.jpg"
import download3Img from "../assets/download3.jpg"
import download4Img from "../assets/download4.jpg"

export default function Jett() {
 

  const [cardStatus, setCardStatus] = useState({
    translation: "Explore",
    comparer: "Explore",
    writer: "Explore",
    intelligence: "Explore",
  });

  

  const [isDarkMode, setIsDarkMode] = useState(false);

  


  const handleToggle = (key:any) => {
    setCardStatus((prev:any) => ({
      ...prev,
      [key]: prev[key] === "Explore" ? "Request Access" : "Explore",
    }));
  };

 


  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`${isDarkMode ? 'dark bg-gray-900' : 'bg-white'} min-h-screen p-6 transition-colors duration-300`}>


      {/* Header  */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className={`text-3xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
            ABG App Store
          </h1>
          <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-6`}>
            Organize, Collaborate, and engage with teams and agents in one unified workspace
          </p>
        </div>
        
        {/* Theme Toggle Button */}
        <div className="flex items-center gap-3">
          <svg className={`w-5 h-5 ${isDarkMode ? 'text-gray-400' : 'text-yellow-500'}`} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
          
          <button
            onClick={toggleTheme}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 focus:outline-none ${
              isDarkMode ? 'bg-gray-600' : 'bg-gray-300'
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-transform duration-300 ${
                isDarkMode ? 'transform translate-x-7' : ''
              }`}
            />
          </button>
          
          <svg className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        </div>
      </div>

      {/* Search and Category */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="Search"
          className={`border rounded px-4 py-2 flex-1 transition-colors ${
            isDarkMode 
              ? 'bg-gray-800 border-gray-600 text-white placeholder-gray-400' 
              : 'bg-white border-gray-300 text-black placeholder-gray-500'
          }`}
        />
        <select className={`border rounded px-4 py-2 transition-colors ${
          isDarkMode 
            ? 'bg-gray-800 border-gray-600 text-white' 
            : 'bg-white border-gray-300 text-black'
        }`}>
          <option>Select Category</option>
          <option>Customer Experience</option>
          <option>Marketing</option>
          <option>IT</option>
          <option>Cybersecurity</option>
          <option>Cloud Services</option>
          <option>Project Management</option>
          <option>Sales & CRM</option>
        </select>
      </div>

      

      <div className="flex gap-4 mb-6 text-sm">
        <span className={`px-3 py-1 rounded-full cursor-pointer ${
          isDarkMode ? 'bg-gray-800 text-gray-300' : 'bg-gray-100 text-gray-600'
        }`}>
          Trending Searches:
        </span>
        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full cursor-pointer">
          My Favorites
        </span>
        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full cursor-pointer">
          Most Used Apps
        </span>
        <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full cursor-pointer">
          New Launches (within 60 days)
        </span>
      </div>

      {/*Cards*/}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

        {/* Card 1 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
          <img
            src={translationImg}
            alt="Language Translation"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              Customer Experience
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Language Translation
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Unlock Bhashini's Capabilities to explore 23 Indian Native Languages.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.translation === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("translation")}
            >
              {cardStatus.translation}
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
          <img
            src={comparerImg}
            alt="Document Comparer"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              Marketing
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Document Comparer
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Analyze financial Statements, Invoices, Compliance Reports and Many more with tailored persons.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.comparer === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("comparer")}
            >
              {cardStatus.comparer}
            </button>
          </div>
        </div>

        {/* Card 3 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
          <img
            src={writerImg}
            alt="Document Writer"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              IT
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Document Writer
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Professional document writer expertise in drafting, reviewing, summarizing CVs, contracts, SOWs,reports.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.writer === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("writer")}
            >
              {cardStatus.writer}
            </button>
          </div>
        </div>

        {/* Card 4 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
            <img
            src={intelligenceImg}
            alt="Website Intelligence"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              IT
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Website Intelligence
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Unlock Data Insights, Effortlessly Extracting and Analyzing Information from Websites.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.intelligence === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("intelligence")}
            >
              {cardStatus.intelligence}
            </button>
          </div>
        </div>

        {/* Card 5 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
         <img
            src={downloadImg}
            alt="Language Translation"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              IT
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Cyber Security
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Unlock Bhashini's Capabilities to explore 23 Indian Native Languages.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.translation === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("translation")}
            >
              {cardStatus.translation}
            </button>
          </div>
        </div>

        {/* Card 6 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
         <img
            src={download2Img}
            alt="Language Translation"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
             Technology & Development
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Cloud Services
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Analyze financial Statements, Invoices, Compliance Reports and Many more with tailored persons.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.comparer === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("comparer")}
            >
              {cardStatus.comparer}
            </button>
          </div>
        </div>

        {/* Card 7 */}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}><img
            src={download3Img}
            alt="Language Translation"
            className="w-full h-40 object-cover"
          />
         
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              Business 
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
              Project Management
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Professional document writer expertise in drafting, reviewing, summarizing CVs, contracts, SOWs,reports.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.writer === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("writer")}
            >
              {cardStatus.writer}
            </button>
          </div>
        </div>

      

       

        {/* Card 8*/}
        <div className={`border rounded-lg shadow-sm overflow-hidden transition-colors ${
          isDarkMode 
            ? 'border-gray-600 bg-gray-800' 
            : 'border-gray-400 bg-white'
        }`}>
         <img
            src={download4Img}
            alt=" Sales & CRM"
            className="w-full h-40 object-cover"
          />
          <div className="p-4">
            <span className="text-xs font-semibold bg-yellow-200 px-2 py-1 rounded">
              Business
            </span>
            <h2 className={`text-lg font-bold mt-2 ${isDarkMode ? 'text-white' : 'text-black'}`}>
             Sales & CRM
            </h2>
            <p className={`text-sm mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Analyze financial Statements, Invoices, Compliance Reports and Many more with tailored persons.
            </p>
            <button
              className={`w-full mt-5 py-2 rounded transition-colors ${
                cardStatus.comparer === "Explore"
                  ? "bg-red-600 text-white hover:bg-red-700"
                  : "bg-gray-400 text-white hover:bg-gray-500"
              }`}
              onClick={() => handleToggle("comparer")}
            >
              {cardStatus.comparer}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}