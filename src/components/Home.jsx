import { useEffect, useState } from "react";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Highlighter from "react-highlight-words";
// import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';

const Home = () => {
  const [text, setText] = useState("");
  const [words, setWords] = useState(0);
  const [characters, setCharacters] = useState(0);
  const [statements, setStatements] = useState(0);
  const [questions, setQuestions] = useState(0);
  const [exclamations, setExclamations] = useState(0);
  const [searchedText, setSearchedText] = useState("");
  const [pasteSupported, setPasteSupported] = useState(false);
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    if (navigator.clipboard && navigator.clipboard.readText) {
      setPasteSupported(true);
    }
  }, []);
  

  const handlePaste = async () => {
    if (!pasteSupported) {
      toast.warning("Clipboard pasting is not supported by your browser.");
      console.warn("Clipboard pasting is not supported by your browser.");
      return;
    }

    try {
      const pastedText = await navigator.clipboard.readText();
      setText(text + pastedText);
      toast.success("Text pasted from your clipboard");
    } catch (err) {
      toast.error("Error reading from clipboard:", err);
      console.error("Error reading from clipboard:", err);
    }
  };

  const handleTextChange = (text) => {
    setWords(text.match(/\b\w+\b/g).length);

    setCharacters(text.replace(/\s/g, "").length);

    setStatements(
      text.split(/[.!?]+/).filter((sentence) => sentence.trim() !== "").length
    );

    setQuestions(text.split("?").length - 1);

    setExclamations(text.split("!").length - 1);
  };

  const handleUppercase = () => {
    setText(text.toUpperCase());
    if (text !== "") {
      toast.success("Text converted to uppercase.");
    }
  };
  const handleLowercase = () => {
    setText(text.toLowerCase());
    if (text !== "") {
      toast.success("Text converted to lowercase.");
    }
  };
  const handleSentensecase = () => {
    let word = text.split(" ");

    let converted = word.map((i) => {
      return i.charAt(0).toUpperCase() + i.slice(1).toLowerCase();
    });

    setText(converted.join(" "));
    if (text !== "") {
      toast.success("Text converted to sentensecase.");
    }
  };
  const handleBase64 = () => {
    setText(btoa(text));
    if (text !== "") {
      toast.success("Encoded into base64!");
    }
  };
  const handleDecode = () => {
    setText(atob(text));
    if (text !== "") {
      toast.success("Decoded text!");
    }
  };
  const handleExtractNumbers = () => {
    setText(text.match(/\d+/g) ? text.match(/\d+/g).join(", ") : []);
    if (text !== "") {
      text.match(/\d+/g)
        ? toast.success("Numbers Extracted!")
        : toast.warning("Does not contain number");
    }
  };
  const handleExtractLinks = () => {
    setText(
      text.match(/(https?:\/\/[^\s]+)/g)
        ? text.match(/(https?:\/\/[^\s]+)/g).join(", ")
        : []
    );
    if (text !== "") {
      text.match(/(https?:\/\/[^\s]+)/g)
        ? toast.success("Link Extracted!")
        : toast.warning("Does not contain link");
    }
  };
  const handleListening = () => {
    // window.speechSynthesis.speak(new SpeechRecognition(text))
  };
  const handleListen = () => {
   window.speechSynthesis.speak(new SpeechSynthesisUtterance(text))
  };
  const handleExtractEmail = () => {
    // Improved regular expression for robust email extraction
    const emailRegex =
      /([a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[-a-zA-Z0-9]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-a-zA-Z0-9]{0,61}[a-zA-Z0-9])?)*)/g;

    const extractedEmails = text.match(emailRegex) || []; // Handle no matches

    // Update state with extracted emails (empty array if no matches)
    setText(extractedEmails.join(", "));

    if (extractedEmails.length > 0) {
      toast.success("Emails extracted successfully!");
    } else {
      toast.warning("No emails found in the text.");
    }
  };

  const handleExtractTexts = () => {
    setText(text.match(/[a-zA-Z]+/g) ? text.match(/[a-zA-Z]+/g).join(" ") : []);

    toast.success("Texts Extracted!");
  };
  const handleRemoveWhitespaces = () => {
    const extraWhitespace = text.match(/\s+/g);
    const cleanedText = text.replace(/\s+/g, " ");

    setText(cleanedText);

    if (extraWhitespace) {
      toast.success("Extra whitespace removed!");
    } else {
      toast.warning("Does not contain extra whitespace!");
    }
  };

  const handleSpecialCharacters = () => {
    if (text !== "") {
      setText(text.split(/[!@#$%^&*()\-_=+\\|[\]{};:?.~]/g).join(" "));
      text.match(/[!@#$%^&*()\-_=+\\|[\]{};:/?.~]/g)
        ? toast.success("Special characters removed!")
        : toast.warning("Does not contain special characters!");
    }
  };

  const handleClearText = () => {
    if (window.confirm("Are you sure you want to delete the text?")) {
      setText("");
      setWords(0);
      setCharacters(0);
      setQuestions(0);
      setStatements(0);
      setExclamations(0);
      setQuestions(0);
      setHighlight(false);
      toast.success("Cleared Text.");
    }
  };
  const onCopyText = () => {
    if (text !== "") {
      toast.success("Text copied!");
    }
  };

  const handleReverse = () => {
    setText(text.split("").reverse().join(""));
    if (text !== "") {
      toast.success("Text reversed!");
    }
  };
  const handleChange = () => {
    let x = prompt("Enter the string to replace.");
    let y = prompt("Enter the string to replace with.");

    // Use regular expression with 'g' flag for global match
    setText(text.replace(new RegExp(x, "g"), y));
  };
  const handleSearch = () => {
    setHighlight(true);
    let searchTerm = prompt("Enter your text to search.");
    setSearchedText(searchTerm);
  };
 
   
  return (
    <div className="flex justify-center min-h-screen bg-indigo-50">
      <div className="flex flex-col mx-10 md:mx-0 w-full md:w-2/3 my-10">
        <label className="text-4xl font-medium text-indigo-500 mt-32 mb-6">
          Enter The Text To Analyze Below
        </label>
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            handleTextChange(e.target.value);
          }}
          placeholder="Enter your text here..."
          className="min-h-60 border text-2xl border-indigo-400 rounded-lg focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-300  placeholder-gray-400 py-4 px-6 resize-y text-gray-700  leading-tight transition duration-300 ease-in-out hover:border-indigo-300 focus:border-opacity-50"
        ></textarea>
      
        <div className="my-6 flex flex-wrap gap-4">

          <button
            onClick={handleUppercase}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Convert to uppercase
          </button>
          <button
            onClick={handleLowercase}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Convert to lowercase
          </button>
          <button
            onClick={handleSentensecase}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Convert to sentensecase
          </button>
          <button
            onClick={handleBase64}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Encode to base64
          </button>
          <button
            onClick={handleDecode}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Decode text
          </button>
          <button
            onClick={handleExtractNumbers}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Extract Numbers
          </button>
          <button
            onClick={handleExtractLinks}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Extract Links
          </button>
          <button
            onClick={handleExtractEmail}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Extract Email
          </button>
          <button
            onClick={handleExtractTexts}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Extract Texts
          </button>

          <button
            onClick={handleRemoveWhitespaces}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Remove whitespaces
          </button>
          <button
            onClick={handleSpecialCharacters}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Remove special characters
          </button>
          <button
            onClick={handleClearText}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Clear Text
          </button>
          <CopyToClipboard text={text} onCopy={onCopyText}>
            <button className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300">
              Copy to clipboard
            </button>
          </CopyToClipboard>

          <button
            onClick={handlePaste}
            disabled={!pasteSupported}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Paste from clipboard
          </button>
          {/* <button
            onClick={handleListening}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Start Listening
          </button> */}
          <button
            onClick={handleListen}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Listen Now
          </button>
          <button
            onClick={handleReverse}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Reverse Text
          </button>
          <button
            onClick={handleChange}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Replace text
          </button>
          <button
            onClick={handleSearch}
            className="bg-indigo-500 rounded-md text-white text-xl px-4 py-2 hover:bg-indigo-700 transition duration-300"
          >
            Search text
          </button>
        </div>
        {text && highlight ? (
          <>
            <label className="text-4xl font-medium text-indigo-500 my-6">
              Highlighted text
            </label>
            <Highlighter
              highlightClassName="YourHighlightClass"
              searchWords={searchedText.split(" ")}
              autoEscape={true}
              textToHighlight={text}
            />
          </>
        ) : (
          ""
        )}
        <label className="text-4xl font-medium text-indigo-500 my-6">
          Your text summary
        </label>
        <p className="text-lg">
          <strong>{text ? words : "0"}</strong> words,{" "}
          <strong>{text ? characters : 0}</strong> characters,{" "}
          <strong>{text ? statements : 0}</strong> statements,{" "}
          <strong>{text ? questions : 0}</strong> questions,{" "}
          <strong>{text ? exclamations : 0}</strong> exclamations.
        </p>
        <p className="text-lg mt-4" >{0.008 * text.split(" ").length} Minutes read</p>

        <label className="text-4xl font-medium text-indigo-500 my-6">
          Preview
        </label>
        <p className="text-lg">{text ? text : "Nothing to preview!!"}</p>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Home;
