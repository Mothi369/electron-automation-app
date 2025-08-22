const StatusIcon = ({ color  }: { color?: string }) => {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g id="Group 48095564">
        <circle
          id="Ellipse 985"
          cx="7"
          cy="7"
          r="7"
          fill={color}
          fillOpacity="0.1"
        />
        <circle id="Ellipse 984" cx="7" cy="7" r="3" fill={color} />
      </g>
    </svg>
  );
};

export default StatusIcon;
