type WindowProps = {
  children: React.ReactNode;
};

function Window({
  children,
}: WindowProps) {
  return (
    <div className="window">
      {children}
    </div>
  );
}

export default Window;