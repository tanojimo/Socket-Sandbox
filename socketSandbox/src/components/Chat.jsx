const Chat = () => {
  return (
    <div className="w-full h-full flex flex-col gap-2">
      <div className="w-full h-full border-4 border-border rounded-xl"></div>
      <div className="w-full h-17 border-4 border-border rounded-xl">
        <input
          type="text"
          placeholder="Type Your Name"
          className="pl-2 w-full h-full"
        />
      </div>
      <div className="w-full h-17 border-4 border-border rounded-xl flex flex-row">
        <input
          type="text"
          placeholder="Message..."
          className="pl-2 w-full h-full"
        />
      </div>
    </div>
  );
};

export default Chat;
