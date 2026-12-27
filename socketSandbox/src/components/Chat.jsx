import { useState } from "react";

const Chat = ({ messages, setMessages }) => {
  const [nameInput, setNameInput] = useState("");
  const [crossVisibility, setCrossVisibility] = useState(false);
  const [msgInput, setMsgInput] = useState("");
  const [sendVisibility, setSendVisibility] = useState(false);
  return (
    <div className="w-full h-full flex flex-col gap-2">
      <div className="w-full h-full border-4 border-border rounded-xl overflow-hidden py-6 px-3">
        {messages.map((val, i) => (
          <div key={i} className="w-full min-h-10 flex items-stretch">
            <div
              className={`${val.type == 1 ? "text-text" : "text-accent"} w-9 shrink-0 flex justify-center items-center text-2xl pb-2`}
            >
              •
            </div>
            <div className="w-[26%] shrink-0 flex justify-center items-center text-sm py-2">
              {val.name}
            </div>
            <div className="text-text-h flex-1 min-w-0 flex justify-center items-center py-2 wrap-break-word">
              {val.msg}
            </div>
          </div>
        ))}
      </div>
      <div className="w-full h-17 border-4 border-border rounded-xl flex flex-row overflow-hidden">
        <input
          type="text"
          value={nameInput}
          placeholder="Type Your Name"
          className="pl-2 w-full h-full"
          onChange={(e) => {
            const val = e.target.value;
            if (val !== "") {
              setCrossVisibility(true);
            } else {
              setCrossVisibility(false);
            }
            setNameInput(val);
          }}
        />
        <div
          className={`${crossVisibility ? "flex" : "hidden"} h-full aspect-square justify-center items-center`}
        >
          <div
            className="bg-transparent hover:bg-accent-bg duration-75 group rounded-full p-2 cursor-pointer"
            onClick={() => {
              setNameInput("");
              setCrossVisibility(false);
            }}
          >
            <svg
              width="800px"
              viewBox="0 0 32 32"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 text-text group-hover:text-accent duration-75"
            >
              <path
                d="M18.8,16l5.5-5.5c0.8-0.8,0.8-2,0-2.8l0,0C24,7.3,23.5,7,23,7c-0.5,0-1,0.2-1.4,0.6L16,13.2l-5.5-5.5  c-0.8-0.8-2.1-0.8-2.8,0C7.3,8,7,8.5,7,9.1s0.2,1,0.6,1.4l5.5,5.5l-5.5,5.5C7.3,21.9,7,22.4,7,23c0,0.5,0.2,1,0.6,1.4  C8,24.8,8.5,25,9,25c0.5,0,1-0.2,1.4-0.6l5.5-5.5l5.5,5.5c0.8,0.8,2.1,0.8,2.8,0c0.8-0.8,0.8-2.1,0-2.8L18.8,16z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
      <div className="w-full h-17 border-4 border-border rounded-xl flex flex-row overflow-hidden">
        <input
          type="text"
          value={msgInput}
          placeholder="Message..."
          className="pl-2 w-full h-full"
          onChange={(e) => {
            const val = e.target.value;
            if (val !== "") {
              setSendVisibility(true);
            } else {
              setSendVisibility(false);
            }
            setMsgInput(val);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              const val = e.target.value;
              if (val !== "") {
                setMessages((prev) => [
                  ...prev,
                  {
                    name: nameInput || "Unknown",
                    msg: val,
                    type: 0,
                  },
                ]);
              }
              setMsgInput("");
              setSendVisibility(false);
            }
          }}
        />
        <div
          className={`${sendVisibility ? "flex" : "hidden"} h-full aspect-square justify-center items-center`}
        >
          <div
            className="bg-accent active:bg-accent hover:bg-accent-bg duration-75 group rounded-full p-2 cursor-pointer"
            onClick={() => {
              if (msgInput !== "") {
                setMessages((prev) => [
                  ...prev,
                  {
                    name: nameInput || "Unknown",
                    msg: msgInput,
                    type: 0,
                  },
                ]);
              }
              setMsgInput("");
              setSendVisibility(false);
            }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1024 1024"
              className="w-6 text-black group-active:text-black group-hover:text-accent duration-75"
            >
              <path
                d="M738.707 151.339c95.586-34.49 188.094 58.019 153.605 153.605L695.528 850.316c-34.785 96.406-166.614 107.65-217.225 18.529l-93.595-164.812a120.002 120.002 0 0 0-45.09-45.091l-164.813-93.595c-89.121-50.611-77.876-182.44 18.529-217.225l545.373-196.783z m93.404 131.884c16.095-44.607-27.076-87.779-71.683-71.683L215.056 408.323c-44.989 16.234-50.236 77.754-8.647 101.372l164.813 93.594a183.999 183.999 0 0 1 69.139 69.139l93.595 164.814c23.618 41.589 85.138 36.342 101.371-8.647l196.784-545.372z m-180.648 98.725c12.497 12.497 12.497 32.758 0 45.255l-144.25 144.25c-12.496 12.497-32.758 12.497-45.255 0-12.496-12.497-12.496-32.758 0-45.255l144.25-144.25c12.497-12.496 32.758-12.496 45.255 0z"
                fill="currentColor"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;
