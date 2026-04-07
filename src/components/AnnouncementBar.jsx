const AnnouncementBar = () => {
  return (
    <div
      className="py-2 overflow-hidden whitespace-nowrap text-center"
      style={{
        background: "#c0533a",
        color: "white",
        fontSize: "11px",
        letterSpacing: "0.08em",
      }}
    >
      <span className=" text-center font-medium uppercase ">
        SHIPPING AND RETURNS ARE ALWAYS FREE FROM OUR PLACE TO YOURS 🙂
      </span>
    </div>
  );
};

export default AnnouncementBar;
