function TwoCol({
  field,
  value,
}: {
  field: string | null;
  value: string | number | null;
}) {
  return (
    <div className="grid grid-cols-3">
      <div className="col-span-1">{field}:</div>
      <div className="col-span-2">{value}</div>
    </div>
  );
}

export default TwoCol;
