type Props = {
  btnLabel: string;
  onClick: () => void;
};

function ExpensiveComponent({ btnLabel, onClick }: Props) {
  console.log("Re-rendered");
  return (
    <>
      <br />
      <button
        className="border rounded-lg px-2 py-1 bg-gray-100"
        type="button"
        onClick={onClick}
      >
        {btnLabel}
      </button>
    </>
  );
}

export default ExpensiveComponent;
