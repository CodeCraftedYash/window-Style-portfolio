interface Props {
  title: string;
}

export default function TitleBar({
  title,
}: Props) {
  return (
    <div className="titlebar">
      <div className="wbtns">
        <div className="wbtn wbtn-min">
          _
        </div>

        <div className="wbtn wbtn-max">
          □
        </div>

        <div className="wbtn wbtn-cls">
          ✕
        </div>
      </div>

      <div className="titlebar-title">
        {title}
      </div>
    </div>
  );
}